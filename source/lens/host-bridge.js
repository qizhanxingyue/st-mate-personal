/* Safe SillyTavern & TauriTavern host adapter for Context Lens (st-context-lens).
 * Zero window.fetch hijacking, zero large disk caching, strict in-memory ring buffer.
 */
import {
    buildContextSnapshot,
    classifyPromptBucket,
    cleanPreviewText,
    computeDroppedFloors,
    describeExtensionSource,
    estimateTokensRough,
    formatPromptDisplayName,
    normalizeWorldEntry,
    reconcileInChatInjections,
} from './analyzer.js';
import { t } from './i18n.js';

const MAX_TRACKED_CHATS = 4;
const MAX_TURNS_PER_CHAT = 2;

function readMessageContent(item) {
    if (!item) return null;
    if (typeof item.content === 'string') return item.content;
    if (typeof item.message?.content === 'string') return item.message.content;
    if (typeof item.getCollection === 'function') {
        const inner = item.getCollection();
        if (Array.isArray(inner) && inner.length > 0) {
            const texts = inner
                .map(m => (typeof m?.content === 'string' ? m.content : ''))
                .filter(Boolean);
            if (texts.length > 0) return texts.join('\n');
        }
    }
    return null;
}

/**
 * Inspects SillyTavern's PromptManager `chatHistory` MessageCollection and separates:
 * - real chat floor messages (user / assistant turns)
 * - in-chat depth-injected messages (@D world info, @D presets, IN_CHAT extension prompts)
 * - control overhead (newMainChat, groupNudge, tool calls)
 */
export function extractChatHistoryCollectionDetails(pm, { nonSystemInjectionProbes = [] } = {}) {
    const pmCollection = typeof pm?.messages?.getCollection === 'function' ? pm.messages.getCollection() : [];
    const histCol = Array.isArray(pmCollection) ? pmCollection.find(m => m && m.identifier === 'chatHistory') : null;
    if (!histCol || typeof histCol.getCollection !== 'function') {
        return { hasCollectionDetail: false, realMessages: [], injectedMessages: [], controlTokens: 0 };
    }
    const rawItems = histCol.getCollection();
    if (!Array.isArray(rawItems)) {
        return { hasCollectionDetail: false, realMessages: [], injectedMessages: [], controlTokens: 0 };
    }

    const probes = (Array.isArray(nonSystemInjectionProbes) ? nonSystemInjectionProbes : [])
        .map(p => String(p || '').trim())
        .filter(p => p.length >= 16);

    const realMessages = [];
    const injectedMessages = [];
    let controlTokens = 0;

    for (const item of rawItems) {
        if (!item) continue;
        const id = String(item.identifier || '');
        const rawTok = typeof item.getTokens === 'function' ? Number(item.getTokens()) : NaN;
        const tokens = Number.isFinite(rawTok) && rawTok >= 0 ? Math.round(rawTok) : null;
        const content = readMessageContent(item);
        const role = String(item.role ?? item.message?.role ?? '').trim().toLowerCase();

        const match = /^chatHistory-(\d+)$/.exec(id);
        if (!match) {
            if (tokens !== null) controlTokens += tokens;
            continue;
        }

        const seq = Number(match[1]);
        const entry = { seq, role, tokens, content };

        if (role === 'system') {
            injectedMessages.push(entry);
            continue;
        }
        if ((role === 'user' || role === 'assistant') && content && probes.length > 0) {
            const trimmed = content.trim();
            const isMatchedInjection = probes.some(probe => trimmed === probe || (probe.length >= 24 && trimmed.includes(probe)));
            if (isMatchedInjection) {
                injectedMessages.push(entry);
                continue;
            }
        }
        realMessages.push(entry);
    }

    realMessages.sort((a, b) => a.seq - b.seq);
    injectedMessages.sort((a, b) => a.seq - b.seq);
    return {
        hasCollectionDetail: true,
        realMessages,
        injectedMessages,
        controlTokens,
    };
}

/**
 * Extracts per-message post-regex sent chat history items from SillyTavern's PromptManager `chatHistory` collection.
 * Sorted oldest -> newest (`chatHistory-1`, `chatHistory-2`, ...) to align 1-to-1 with `dropped.includedIndices`,
 * excluding in-chat `system` depth injections so floor indexing stays exact.
 */
export function extractSentChatHistoryMessages(pm, options = {}) {
    return extractChatHistoryCollectionDetails(pm, options).realMessages;
}

export function createHostBridge({ appRoot, getContext }) {
    let coreModPromise = null;
    let openaiModPromise = null;
    let wiModPromise = null;
    let tokModPromise = null;

    const loadCore = () => {
        if (!coreModPromise) {
            coreModPromise = import(new URL('script.js', appRoot).href).catch(() => {
                coreModPromise = null;
                return null;
            });
        }
        return coreModPromise;
    };
    const loadOpenAi = () => {
        if (!openaiModPromise) {
            openaiModPromise = import(new URL('scripts/openai.js', appRoot).href).catch(() => {
                openaiModPromise = null;
                return null;
            });
        }
        return openaiModPromise;
    };
    const loadWorldInfo = () => {
        if (!wiModPromise) {
            wiModPromise = import(new URL('scripts/world-info.js', appRoot).href).catch(() => {
                wiModPromise = null;
                return null;
            });
        }
        return wiModPromise;
    };
    const loadTokenizers = () => {
        if (!tokModPromise) {
            tokModPromise = import(new URL('scripts/tokenizers.js', appRoot).href).catch(() => {
                tokModPromise = null;
                return null;
            });
        }
        return tokModPromise;
    };

    // Pure in-memory storage (released automatically on tab close; zero localStorage/IDB bloat)
    // Map<chatKey, { turns: Snapshot[], preflight: Snapshot | null }>
    const chatMemory = new Map();
    let latestActivatedWorldEntries = [];
    let latestActivatedChatKey = '';
    let preflightInFlight = false;
    let preflightCapturedMessages = null;
    let preflightRunning = false;
    const listeners = [];
    // Private mobile build (2026-12-29): never hold a generation event open for analytics.
    let analyticsEpoch = 0;
    let analyticsTimer = null;
    function discardPending() {
        analyticsEpoch++;
        if (analyticsTimer !== null) clearTimeout(analyticsTimer);
        analyticsTimer = null;
    }
    function later(job) {
        discardPending();
        const epoch = analyticsEpoch;
        const chatKey = currentChatKey();
        if (!chatKey || preflightRunning) return;
        const current = () => epoch === analyticsEpoch && currentChatKey() === chatKey && !preflightRunning;
        analyticsTimer = setTimeout(async () => {
            analyticsTimer = null;
            try {
                if (!current()) return;
                const snap = await job();
                if (current() && snap?.chatKey === chatKey) recordLiveTurn(snap);
            } catch { /* Optional stats must never interrupt chat. */ }
        }, 0);
    }
    const onSnapshotCallbacks = new Set();

    // Session-only undo map for safe 1-click trimming: Map<itemKey, changeRecord>
    const sessionChanges = new Map();

    function currentChatKey() {
        const c = getContext?.();
        if (!c) return '';
        const chatId = typeof c.getCurrentChatId === 'function' ? String(c.getCurrentChatId() || '') : '';
        if (c.groupId != null && String(c.groupId).trim() !== '') {
            return `group:${String(c.groupId)}:${chatId}`;
        }
        if (c.characterId != null && c.characters?.[c.characterId]?.avatar) {
            return `char:${c.characters[c.characterId].avatar}:${chatId}`;
        }
        return chatId ? `chat:${chatId}` : '';
    }

    function hasActiveChat() {
        const c = getContext?.();
        if (!c) return false;
        const hasGroup = c.groupId != null && String(c.groupId).trim() !== '';
        const hasChar = c.characterId != null && c.characterId !== '' && Boolean(c.characters?.[c.characterId]);
        return hasGroup || hasChar;
    }

    function ensureChatSlot(key) {
        if (!key) return null;
        if (!chatMemory.has(key)) {
            if (chatMemory.size >= MAX_TRACKED_CHATS) {
                const oldestKey = chatMemory.keys().next().value;
                if (oldestKey !== undefined) chatMemory.delete(oldestKey);
            }
            chatMemory.set(key, { turns: [], preflight: null });
        }
        return chatMemory.get(key);
    }

    function notifyUpdate() {
        for (const fn of onSnapshotCallbacks) {
            try { fn(); } catch { /* ignore */ }
        }
    }

    async function countTextTokensSafe(text, tokMod) {
        const raw = String(text || '');
        if (!raw) return 0;
        try {
            if (typeof tokMod?.getTokenCountAsync === 'function') {
                const n = await tokMod.getTokenCountAsync(raw);
                if (Number.isFinite(n) && n >= 0) return Math.round(n);
            }
        } catch { /* fall through */ }
        return estimateTokensRough(raw);
    }

    async function buildChatFloorStats(
        c,
        sentChatCount,
        tokMod,
        { contextBudget = 0, totalTokens = 0, maxReplyTokens = 0, sentFloorMessages = [] } = {},
    ) {
        const chat = Array.isArray(c?.chat) ? c.chat : [];
        const dropped = computeDroppedFloors({
            chatMessages: chat,
            sentChatCount,
            contextBudget,
            totalTokens,
            maxReplyTokens,
        });
        const sentList = Array.isArray(sentFloorMessages) ? sentFloorMessages : [];
        // Align post-regex PromptManager chatHistory messages from the newest tail so indices stay paired
        const sentOffset = sentList.length > 0 ? dropped.includedIndices.length - sentList.length : Infinity;
        const floors = [];
        for (let pos = 0; pos < dropped.includedIndices.length; pos += 1) {
            const idx = dropped.includedIndices[pos];
            const msg = chat[idx];
            if (!msg) continue;
            const sentMsg = pos >= sentOffset ? sentList[pos - sentOffset] : null;
            const rawText = String(msg.mes || '');
            let tokens = null;
            let isExactSent = false;

            if (sentMsg) {
                if (Number.isFinite(sentMsg.tokens) && sentMsg.tokens >= 0) {
                    tokens = Math.round(sentMsg.tokens);
                    isExactSent = true;
                } else if (typeof sentMsg.content === 'string') {
                    tokens = await countTextTokensSafe(sentMsg.content, tokMod);
                    isExactSent = true;
                }
            }
            if (tokens === null) {
                const cachedRaw = Number(msg?.extra?.token_count);
                if (Number.isFinite(cachedRaw) && cachedRaw > 0) {
                    tokens = Math.round(cachedRaw);
                } else {
                    tokens = await countTextTokensSafe(rawText, tokMod);
                }
            }
            const snippetSource = typeof sentMsg?.content === 'string' && sentMsg.content.trim()
                ? sentMsg.content
                : rawText;
            const cleanLine = snippetSource.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            floors.push({
                floorId: idx,
                isUser: Boolean(msg.is_user),
                speaker: String(msg.name || (msg.is_user ? t('diet.badgeUser') : t('diet.badgeAssistant'))),
                snippet: cleanLine.length > 56 ? `${cleanLine.slice(0, 56)}…` : cleanLine,
                tokens,
                isExactSent,
            });
        }
        return { dropped, floors };
    }

    function safeSubstituteParams(text, c) {
        const raw = String(text ?? '');
        if (!raw) return '';
        if (typeof c?.substituteParams === 'function') {
            try {
                const sub = c.substituteParams(raw);
                if (typeof sub === 'string') return sub;
            } catch { /* fall through to raw */ }
        }
        return raw;
    }

    async function collectInChatExtensionCandidates(c, tokMod) {
        const extMap = c?.extensionPrompts;
        if (!extMap || typeof extMap !== 'object') return [];
        const out = [];
        for (const [key, entry] of Object.entries(extMap)) {
            if (!entry || typeof entry !== 'object') continue;
            // extension_prompt_types.IN_CHAT === 1
            if (Number(entry.position) !== 1) continue;
            if (key.startsWith('customWIOutlet_')) continue;
            const rawVal = String(entry.value ?? '');
            if (!rawVal.trim()) continue;

            if (typeof entry.filter === 'function') {
                try {
                    const pass = await entry.filter();
                    if (pass === false) continue;
                } catch { /* fail-open */ }
            }

            const text = safeSubstituteParams(rawVal, c);
            if (!text.trim()) continue;
            const tokens = await countTextTokensSafe(text, tokMod);
            if (tokens <= 0) continue;

            const roleNum = Number(entry.role ?? 0);
            const roleStr = roleNum === 1 ? 'user' : roleNum === 2 ? 'assistant' : 'system';
            out.push({
                rawKey: key,
                identifier: key.replace(/\W+/g, '_'),
                isCustomDepthWi: key.startsWith('customDepthWI'),
                depth: Number.isFinite(Number(entry.depth)) ? Number(entry.depth) : 4,
                role: roleStr,
                tokens,
                preview: cleanPreviewText(text, 56),
                rawProbe: text.trim().slice(0, 36),
            });
        }
        return out;
    }

    async function collectDepthPresetCandidates(pm, existingTopIds, tokMod, c) {
        if (!pm) return [];
        const promptList = Array.isArray(pm.serviceSettings?.prompts)
            ? pm.serviceSettings.prompts
            : (Array.isArray(pm.prompts) ? pm.prompts : []);
        if (!promptList.length) return [];

        const out = [];
        for (const p of promptList) {
            if (!p || !p.identifier) continue;
            // INJECTION_POSITION.ABSOLUTE === 1
            if (Number(p.injection_position) !== 1) continue;
            const id = String(p.identifier);
            if (existingTopIds.has(id)) continue;

            const orderEntry = pm.activeCharacter && typeof pm.getPromptOrderEntry === 'function'
                ? pm.getPromptOrderEntry(pm.activeCharacter, id)
                : null;
            const enabled = orderEntry ? orderEntry.enabled !== false : p.enabled !== false;
            if (!enabled) continue;

            const rawContent = String(p.content ?? '');
            if (!rawContent.trim()) continue;
            const text = safeSubstituteParams(rawContent, c);
            if (!text.trim()) continue;
            const tokens = await countTextTokensSafe(text, tokMod);
            if (tokens <= 0) continue;

            out.push({
                identifier: id,
                name: String(p.name || '').trim() || formatPromptDisplayName(id, p),
                depth: Number.isFinite(Number(p.injection_depth)) ? Number(p.injection_depth) : 4,
                role: String(p.role || 'system').toLowerCase(),
                marker: Boolean(p.marker),
                systemPrompt: Boolean(p.system_prompt),
                enabled: true,
                tokens,
                rawProbe: text.trim().slice(0, 36),
            });
        }
        return out;
    }

    async function extractPromptManagerSegments(pm) {
        const segments = [];
        if (!pm) return segments;
        const counts = typeof pm.tokenHandler?.getCounts === 'function'
            ? pm.tokenHandler.getCounts()
            : (pm.tokenHandler?.counts || {});
        const collection = typeof pm.messages?.getCollection === 'function'
            ? pm.messages.getCollection()
            : [];

        if (Array.isArray(collection) && collection.length > 0) {
            for (const msg of collection) {
                if (!msg) continue;
                const identifier = String(msg.identifier || '');

                // Unpack SillyTavern `main` MessageCollection so relative extension prompts
                // (summary, authorsNote, vectorsMemory, vectorsDataBank, smartContext, custom BEFORE_PROMPT/IN_PROMPT)
                // injected via `injectToMain()` are separated cleanly into `personaExt` instead of inflating `main`.
                if (identifier === 'main' && typeof msg.getCollection === 'function') {
                    const innerItems = msg.getCollection();
                    if (Array.isArray(innerItems) && innerItems.length > 0) {
                        for (const inner of innerItems) {
                            if (!inner) continue;
                            const innerId = String(inner.identifier || 'main');
                            const innerTok = typeof inner.getTokens === 'function' ? inner.getTokens() : 0;
                            if (innerId === 'main') {
                                const promptMeta = typeof pm.getPromptById === 'function' ? pm.getPromptById('main') : null;
                                const orderEntry = pm.activeCharacter && typeof pm.getPromptOrderEntry === 'function'
                                    ? pm.getPromptOrderEntry(pm.activeCharacter, 'main')
                                    : null;
                                segments.push({
                                    identifier: 'main',
                                    name: formatPromptDisplayName('main', promptMeta),
                                    bucket: 'preset',
                                    tokens: Math.max(0, Math.round(Number(innerTok) || 0)),
                                    marker: Boolean(promptMeta?.marker),
                                    systemPrompt: Boolean(promptMeta?.system_prompt),
                                    extension: false,
                                    enabled: orderEntry ? orderEntry.enabled !== false : true,
                                });
                            } else {
                                const desc = describeExtensionSource(innerId, { positionType: 'in_prompt' });
                                const innerContent = readMessageContent(inner);
                                segments.push({
                                    identifier: desc.identifier,
                                    sourceKey: desc.rawKey,
                                    nameKey: desc.nameKey,
                                    nameParams: desc.nameParams,
                                    name: desc.name,
                                    hintKey: desc.hintKey,
                                    hintParams: desc.hintParams,
                                    sourceHint: desc.sourceHint,
                                    preview: cleanPreviewText(innerContent || '', 56),
                                    bucket: desc.bucket,
                                    tokens: Math.max(0, Math.round(Number(innerTok) || 0)),
                                    marker: false,
                                    systemPrompt: false,
                                    extension: true,
                                    enabled: true,
                                    isDepthPos: false,
                                    positionType: 'in_prompt',
                                });
                            }
                        }
                        continue;
                    }
                }

                const promptMeta = identifier && typeof pm.getPromptById === 'function'
                    ? pm.getPromptById(identifier)
                    : null;
                const orderEntry = identifier && pm.activeCharacter && typeof pm.getPromptOrderEntry === 'function'
                    ? pm.getPromptOrderEntry(pm.activeCharacter, identifier)
                    : null;
                const rawTokens = typeof msg.getTokens === 'function' ? msg.getTokens() : Number(counts?.[identifier] || 0);
                const bucket = classifyPromptBucket(identifier, promptMeta);
                const preview = bucket === 'personaExt' ? cleanPreviewText(readMessageContent(msg) || '', 56) : '';
                segments.push({
                    identifier,
                    name: formatPromptDisplayName(identifier, promptMeta),
                    bucket,
                    tokens: Math.max(0, Math.round(Number(rawTokens) || 0)),
                    marker: Boolean(promptMeta?.marker),
                    systemPrompt: Boolean(promptMeta?.system_prompt),
                    extension: Boolean(promptMeta?.extension),
                    enabled: orderEntry ? orderEntry.enabled !== false : true,
                    preview,
                });
            }
            return segments;
        }

        // Fallback to tokenHandler.counts map if collection is empty
        if (counts && typeof counts === 'object') {
            for (const [identifier, rawTok] of Object.entries(counts)) {
                const promptMeta = typeof pm.getPromptById === 'function' ? pm.getPromptById(identifier) : null;
                const orderEntry = pm.activeCharacter && typeof pm.getPromptOrderEntry === 'function'
                    ? pm.getPromptOrderEntry(pm.activeCharacter, identifier)
                    : null;
                segments.push({
                    identifier,
                    name: formatPromptDisplayName(identifier, promptMeta),
                    bucket: classifyPromptBucket(identifier, promptMeta),
                    tokens: Math.max(0, Math.round(Number(rawTok) || 0)),
                    marker: Boolean(promptMeta?.marker),
                    systemPrompt: Boolean(promptMeta?.system_prompt),
                    extension: Boolean(promptMeta?.extension),
                    enabled: orderEntry ? orderEntry.enabled !== false : true,
                });
            }
        }
        return segments;
    }

    async function enrichWorldEntries(rawEntries, tokMod) {
        const list = Array.isArray(rawEntries) ? rawEntries : [];
        const out = [];
        for (const entry of list) {
            if (!entry) continue;
            const tok = await countTextTokensSafe(entry.content || '', tokMod);
            out.push(normalizeWorldEntry(entry, tok));
        }
        return out;
    }

    async function assembleChatCompletionSnapshot({ source, rawMessages, worldEntriesRaw, squashed }) {
        const c = getContext?.();
        const [oaiMod, tokMod] = await Promise.all([loadOpenAi(), source === 'preflight' ? loadTokenizers() : null]);
        const pm = oaiMod?.promptManager || null;
        const oai = oaiMod?.oai_settings || c?.chatCompletionSettings || {};

        const baseSegments = await extractPromptManagerSegments(pm);
        const existingTopIds = new Set(baseSegments.map(s => s.identifier).filter(Boolean));
        const [worldEntries, depthPresets, inChatExtensions] = await Promise.all([
            enrichWorldEntries(worldEntriesRaw, tokMod),
            collectDepthPresetCandidates(pm, existingTopIds, tokMod, c),
            collectInChatExtensionCandidates(c, tokMod),
        ]);

        const nonSystemInjectionProbes = [];
        for (const dp of depthPresets) {
            if (dp.role !== 'system' && dp.rawProbe) nonSystemInjectionProbes.push(dp.rawProbe);
        }
        for (const ext of inChatExtensions) {
            if (ext.role !== 'system' && ext.rawProbe) nonSystemInjectionProbes.push(ext.rawProbe);
        }

        const contextBudget = Number(pm?.serviceSettings?.openai_max_context || oai?.openai_max_context || c?.maxContext || 0);
        const maxReplyTokens = Number(pm?.serviceSettings?.openai_max_tokens || oai?.openai_max_tokens || 0);
        const totalTokensOverride = Number(pm?.tokenUsage || 0) > 0 ? Number(pm.tokenUsage) : null;
        const estimatedTotal = totalTokensOverride || baseSegments.reduce((s, p) => s + (p.tokens || 0), 0);

        // Separate real sent chat floors from in-chat depth injections inside PromptManager `chatHistory`
        const histDetails = extractChatHistoryCollectionDetails(pm, { nonSystemInjectionProbes });
        const sentFloorMessages = histDetails.realMessages;
        let chatMsgCount = sentFloorMessages.length;
        if (!chatMsgCount && Array.isArray(rawMessages)) {
            chatMsgCount = rawMessages.filter(m => m && !m.tool_calls && ['user', 'assistant', 'tool'].includes(String(m.role || '').toLowerCase())).length;
        }
        const { dropped, floors } = await buildChatFloorStats(c, chatMsgCount, tokMod, {
            contextBudget,
            totalTokens: estimatedTotal,
            maxReplyTokens,
            sentFloorMessages,
        });

        const realFloorsTokens = floors.reduce((sum, f) => sum + (f.tokens || 0), 0);
        const { segments: promptSegments } = reconcileInChatInjections({
            promptSegments: baseSegments,
            worldEntries,
            depthPresets,
            inChatExtensions,
            injectedMessages: histDetails.injectedMessages,
            realFloorsTokens,
            controlTokens: histDetails.controlTokens,
            hasCollectionDetail: histDetails.hasCollectionDetail,
        });

        return buildContextSnapshot({
            source,
            timestamp: Date.now(),
            chatKey: currentChatKey(),
            apiType: String(c?.mainApi || 'openai'),
            contextBudget,
            maxReplyTokens,
            squashEnabled: Boolean(oai?.squash_system_messages),
            squashed: Boolean(squashed),
            rawMessages: Array.isArray(rawMessages) ? rawMessages.map(m => ({ role: m?.role, content: m?.content })) : [],
            promptSegments,
            worldEntries,
            chatHistoryFloors: floors,
            dropped,
            totalTokensOverride,
        });
    }

    async function assembleFallbackSnapshot(generateData = null, live = false) {
        const c = getContext?.();
        if (!c) return null;
        const tokMod = live ? null : await loadTokenizers();
        const chat = Array.isArray(c.chat) ? c.chat : [];
        const charObj = c.characterId != null ? c.characters?.[c.characterId] : null;
        const charData = charObj?.data || charObj || {};

        const descTok = await countTextTokensSafe(charData.description || '', tokMod);
        const persTok = await countTextTokensSafe(charData.personality || '', tokMod);
        const scenTok = await countTextTokensSafe(charData.scenario || '', tokMod);
        const exTok = await countTextTokensSafe(charData.mes_example || '', tokMod);
        const worldEntries = await enrichWorldEntries(
            latestActivatedChatKey === currentChatKey() ? latestActivatedWorldEntries : [],
            tokMod,
        );
        const wiTok = worldEntries.reduce((sum, w) => sum + w.tokens, 0);
        const { dropped, floors } = await buildChatFloorStats(c, chat.filter(m => m && !m.is_system).length, tokMod);
        const chatTok = floors.reduce((sum, f) => sum + f.tokens, 0);

        const extSegments = [];
        let extTokSum = 0;
        if (c.extensionPrompts && typeof c.extensionPrompts === 'object') {
            for (const [key, entry] of Object.entries(c.extensionPrompts)) {
                if (!entry || typeof entry !== 'object') continue;
                const pos = Number(entry.position);
                if (pos === -1 || key.startsWith('customDepthWI') || key.startsWith('customWIOutlet_')) continue;
                const rawVal = String(entry.value ?? '');
                if (!rawVal.trim()) continue;
                const text = safeSubstituteParams(rawVal, c);
                const tok = await countTextTokensSafe(text, tokMod);
                if (tok <= 0) continue;
                const isDepthPos = pos === 1;
                const desc = describeExtensionSource(key, {
                    depth: isDepthPos && Number.isFinite(Number(entry.depth)) ? Number(entry.depth) : null,
                    isDepthPos,
                    positionType: isDepthPos ? 'in_chat' : 'in_prompt',
                });
                extSegments.push({
                    identifier: desc.identifier,
                    sourceKey: desc.rawKey,
                    nameKey: desc.nameKey,
                    nameParams: desc.nameParams,
                    name: desc.name,
                    hintKey: desc.hintKey,
                    hintParams: desc.hintParams,
                    sourceHint: desc.sourceHint,
                    preview: cleanPreviewText(text, 56),
                    bucket: desc.bucket,
                    tokens: tok,
                    extension: true,
                    isDepthPos,
                    depth: desc.depth,
                    positionType: desc.positionType,
                });
                extTokSum += tok;
            }
        }

        const rawPromptStr = typeof generateData?.prompt === 'string'
            ? generateData.prompt
            : typeof generateData?.input === 'string'
                ? generateData.input
                : '';
        const knownSum = descTok + persTok + scenTok + exTok + wiTok + chatTok + extTokSum;
        const totalEst = rawPromptStr ? await countTextTokensSafe(rawPromptStr, tokMod) : knownSum;
        const residualPreset = Math.max(0, totalEst - knownSum);

        const segments = [
            { identifier: 'main', name: t('bucket.preset'), bucket: 'preset', tokens: residualPreset, marker: true },
            { identifier: 'charDescription', name: t('breakdown.itemCharDesc'), bucket: 'character', tokens: descTok, marker: true },
            { identifier: 'charPersonality', name: t('breakdown.itemCharPers'), bucket: 'character', tokens: persTok, marker: true },
            { identifier: 'scenario', name: t('breakdown.itemScenario'), bucket: 'character', tokens: scenTok, marker: true },
            { identifier: 'dialogueExamples', name: t('breakdown.itemExamples'), bucket: 'character', tokens: exTok, marker: true },
            { identifier: 'worldInfoBefore', name: t('bucket.worldInfo'), bucket: 'worldInfo', tokens: wiTok, marker: true },
            { identifier: 'chatHistory', name: t('bucket.chatHistory'), bucket: 'chatHistory', tokens: chatTok, marker: true },
            ...extSegments,
        ].filter(s => s.tokens > 0 || s.bucket === 'chatHistory');

        return buildContextSnapshot({
            source: 'fallback',
            timestamp: Date.now(),
            chatKey: currentChatKey(),
            apiType: String(c.mainApi || 'textgenerationwebui'),
            contextBudget: Number(c.maxContext || 0),
            maxReplyTokens: 0,
            rawMessages: rawPromptStr ? [{ role: 'system', content: rawPromptStr }] : [],
            promptSegments: segments,
            worldEntries,
            chatHistoryFloors: floors,
            dropped,
            totalTokensOverride: totalEst,
        });
    }

    function recordLiveTurn(snapshot) {
        if (!snapshot || !snapshot.chatKey) return;
        const slot = ensureChatSlot(snapshot.chatKey);
        if (!slot) return;
        slot.turns.push(snapshot);
        if (slot.turns.length > MAX_TURNS_PER_CHAT) {
            slot.turns.splice(0, slot.turns.length - MAX_TURNS_PER_CHAT);
        }
        slot.preflight = null;
        notifyUpdate();
    }

    function recordPreflight(snapshot) {
        if (!snapshot || !snapshot.chatKey) return;
        const slot = ensureChatSlot(snapshot.chatKey);
        if (!slot) return;
        slot.preflight = snapshot;
        notifyUpdate();
    }

    function getCurrentViewState() {
        const key = currentChatKey();
        const slot = key ? chatMemory.get(key) : null;
        if (!slot) {
            return { current: null, previous: null, hasChat: hasActiveChat(), sessionChanges };
        }
        if (slot.preflight) {
            const prevTurn = slot.turns.length > 0 ? slot.turns[slot.turns.length - 1] : null;
            return { current: slot.preflight, previous: prevTurn, hasChat: hasActiveChat(), sessionChanges };
        }
        const curr = slot.turns.length > 0 ? slot.turns[slot.turns.length - 1] : null;
        const prev = slot.turns.length > 1 ? slot.turns[slot.turns.length - 2] : null;
        return { current: curr, previous: prev, hasChat: hasActiveChat(), sessionChanges };
    }

    async function runPreflightCheck() {
        if (preflightRunning) return { ok: false, reason: t('overview.preflightBusy') };
        if (!hasActiveChat()) return { ok: false, reason: t('overview.preflightNoChat') };

        const c = getContext?.();
        const [api, oaiMod, wiMod] = await Promise.all([loadCore(), loadOpenAi(), loadWorldInfo()]);
        if (api?.is_send_press || api?.isChatSaving) {
            return { ok: false, reason: t('overview.preflightBusy') };
        }

        discardPending();
        preflightRunning = true;
        preflightInFlight = true;
        preflightCapturedMessages = null;
        try {
            // 1. Pure dry-run World Info scan (emits zero events, never modifies timed effects)
            let dryWorldEntries = [];
            if (typeof wiMod?.checkWorldInfo === 'function') {
                try {
                    const chatTexts = (Array.isArray(c?.chat) ? c.chat : [])
                        .filter(m => m && !m.is_system)
                        .map(m => String(m.mes || ''))
                        .reverse();
                    const maxCtx = Number(
                        oaiMod?.promptManager?.serviceSettings?.openai_max_context ||
                        oaiMod?.oai_settings?.openai_max_context ||
                        c?.maxContext ||
                        8192,
                    );
                    const wiRes = await wiMod.checkWorldInfo(chatTexts, maxCtx, true);
                    if (wiRes?.allActivatedEntries) {
                        dryWorldEntries = Array.from(wiRes.allActivatedEntries);
                    }
                } catch {
                    // non-fatal; continue with PromptManager scan
                }
            }

            // 2. Native SillyTavern dry-run prompt assembly (zero API network call)
            const isChatCompletion = !c?.mainApi || c.mainApi === 'openai';
            if (isChatCompletion && typeof api?.Generate === 'function') {
                await api.Generate('normal', {}, true);
                const snap = await assembleChatCompletionSnapshot({
                    source: 'preflight',
                    rawMessages: preflightCapturedMessages || [],
                    worldEntriesRaw: dryWorldEntries,
                    squashed: false, // openai.js skips squashSystemMessages during dryRun=true
                });
                recordPreflight(snap);
                return { ok: true, snapshot: snap };
            }

            // Text Completion graceful fallback
            if (typeof api?.Generate === 'function') {
                await api.Generate('normal', {}, true);
            }
            latestActivatedChatKey = currentChatKey();
            latestActivatedWorldEntries = dryWorldEntries;
            const fallbackSnap = await assembleFallbackSnapshot(null);
            if (fallbackSnap) {
                fallbackSnap.source = 'preflight';
                recordPreflight(fallbackSnap);
                return { ok: true, snapshot: fallbackSnap };
            }
            return { ok: false, reason: t('common.unknown') };
        } catch (err) {
            return { ok: false, reason: err?.message || t('common.unknown') };
        } finally {
            preflightInFlight = false;
            preflightCapturedMessages = null;
            preflightRunning = false;
        }
    }

    function isBaiBaiTakingOverPrompts() {
        if (typeof document === 'undefined') return false;
        return Boolean(
            document.querySelector('#completion_prompt_manager_list .stbb-prompt-group, #completion_prompt_manager_list .baibai-prompt-group, .bb-prompt-group-header'),
        );
    }

    async function setPresetPromptEnabled(identifier, enabled, meta = {}) {
        const oaiMod = await loadOpenAi();
        const pm = oaiMod?.promptManager;
        if (!pm || !identifier) {
            return { ok: false, reason: 'PromptManager unavailable' };
        }
        const promptObj = typeof pm.getPromptById === 'function' ? pm.getPromptById(identifier) : null;
        if (promptObj?.marker) {
            return { ok: false, reason: 'System marker slot cannot be disabled' };
        }
        const activeChar = pm.activeCharacter;
        const entry = typeof pm.getPromptOrderEntry === 'function' && activeChar
            ? pm.getPromptOrderEntry(activeChar, identifier)
            : null;
        if (!entry) {
            return { ok: false, reason: 'Prompt order entry not found' };
        }
        entry.enabled = Boolean(enabled);
        if (typeof pm.saveServiceSettings === 'function') {
            await pm.saveServiceSettings();
        }
        // Respect BaiBai Tools prompt group takeover: never force pm.render(false) when BaiBai owns the list DOM
        if (!isBaiBaiTakingOverPrompts() && typeof pm.render === 'function') {
            try { pm.render(false); } catch { /* ignore */ }
        }

        const key = `preset:${identifier}`;
        if (!enabled) {
            sessionChanges.set(key, {
                category: 'preset',
                identifier,
                name: meta.name || promptObj?.name || identifier,
                originalTokens: meta.tokens || 0,
                state: 'disabled',
            });
        } else {
            sessionChanges.delete(key);
        }
        notifyUpdate();
        return { ok: true };
    }

    async function setWorldInfoEntryState(worldName, uid, patch = {}, meta = {}) {
        const wiMod = await loadWorldInfo();
        if (!wiMod || typeof wiMod.loadWorldInfo !== 'function' || typeof wiMod.saveWorldInfo !== 'function') {
            return { ok: false, reason: 'World Info API unavailable' };
        }
        const data = await wiMod.loadWorldInfo(worldName);
        if (!data || !data.entries) {
            return { ok: false, reason: `World Info "${worldName}" not found` };
        }
        const entry = data.entries[uid] ?? Object.values(data.entries).find(e => String(e?.uid) === String(uid));
        if (!entry) {
            return { ok: false, reason: `Entry #${uid} not found` };
        }

        const key = `wi:${worldName}:${uid}`;
        const prevDisable = Boolean(entry.disable);
        const prevConstant = Boolean(entry.constant);

        // Safety lock: never convert a Blue entry to Green if it has zero keywords!
        if (patch.constant === false) {
            const kws = Array.isArray(entry.key) ? entry.key.map(k => String(k || '').trim()).filter(Boolean) : [];
            if (kws.length === 0) {
                return { ok: false, reason: t('diet.noKeywordsHint') };
            }
        }

        if (typeof patch.disable === 'boolean') entry.disable = patch.disable;
        if (typeof patch.constant === 'boolean') entry.constant = patch.constant;

        await wiMod.saveWorldInfo(worldName, data, true);
        if (typeof wiMod.reloadEditor === 'function') {
            try { wiMod.reloadEditor(worldName, false); } catch { /* ignore */ }
        }

        if (patch.restore) {
            sessionChanges.delete(key);
        } else {
            const existing = sessionChanges.get(key);
            sessionChanges.set(key, {
                category: 'worldInfo',
                world: worldName,
                uid: String(uid),
                name: meta.name || entry.comment || worldName,
                originalTokens: existing?.originalTokens ?? meta.tokens ?? 0,
                prevDisable: existing?.prevDisable ?? prevDisable,
                prevConstant: existing?.prevConstant ?? prevConstant,
                hasKeywords: Boolean(meta.hasKeywords),
                isDepthPos: Boolean(meta.isDepthPos),
                depth: meta.depth ?? 4,
                state: patch.disable === true ? 'disabled' : (patch.constant === false ? 'converted_green' : ''),
            });
        }
        notifyUpdate();
        return { ok: true };
    }

    async function restoreSessionItem(key) {
        const change = sessionChanges.get(key);
        if (!change) return { ok: false };
        if (change.category === 'preset') {
            return setPresetPromptEnabled(change.identifier, true, change);
        }
        if (change.category === 'worldInfo') {
            return setWorldInfoEntryState(
                change.world,
                change.uid,
                { disable: Boolean(change.prevDisable), constant: Boolean(change.prevConstant), restore: true },
                change,
            );
        }
        return { ok: false };
    }

    async function restoreAllSessionChanges() {
        const keys = [...sessionChanges.keys()];
        let restored = 0;
        for (const key of keys) {
            const res = await restoreSessionItem(key);
            if (res.ok) restored += 1;
        }
        return restored;
    }

    async function openWorldInfoEditor(worldName) {
        if (!worldName) return false;
        const wiMod = await loadWorldInfo();
        try {
            const icon = document.querySelector('#WI-SP-button .drawer-icon');
            const content = document.querySelector('#WorldInfo');
            if (icon && content && !content.classList.contains('openDrawer')) {
                icon.click();
            }
            if (typeof wiMod?.reloadEditor === 'function') {
                wiMod.reloadEditor(worldName, true);
            }
            const sel = document.getElementById('world_editor_select');
            if (sel && sel.options) {
                for (const opt of sel.options) {
                    if (String(opt.textContent || '').trim() === worldName) {
                        sel.value = opt.value;
                        sel.dispatchEvent(new Event('change', { bubbles: true }));
                        break;
                    }
                }
            }
            return true;
        } catch {
            return false;
        }
    }

    async function jumpToChatFloor(mesId) {
        const idNum = Number(mesId);
        if (!Number.isFinite(idNum) || idNum < 0) return false;
        const api = await loadCore();
        try {
            // TauriTavern bounded ChatSurface official jump entry point
            if (typeof api?.jumpBoundedChatSurfaceToMessage === 'function') {
                await api.jumpBoundedChatSurfaceToMessage(idNum);
                return true;
            }
        } catch { /* fall back to DOM scroll */ }

        const el = document.querySelector(`#chat .mes[mesid="${idNum}"]`);
        if (!el) return false;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('scl-floor-highlight');
        setTimeout(() => el.classList.remove('scl-floor-highlight'), 1800);
        return true;
    }

    function attachHostEvents() {
        const c = getContext?.();
        const es = c?.eventSource;
        const types = c?.eventTypes || c?.event_types;
        if (!es || !types) return;

        const bind = (eventName, handler) => {
            if (!eventName) return;
            es.on(eventName, handler);
            listeners.push([eventName, handler]);
        };

        bind(types.WORLD_INFO_ACTIVATED, entries => {
            latestActivatedChatKey = currentChatKey();
            latestActivatedWorldEntries = Array.isArray(entries) ? entries.slice() : [];
        });

        bind(types.CHAT_COMPLETION_PROMPT_READY, eventData => {
            if (!eventData || typeof eventData !== 'object') return;
            const rawChat = Array.isArray(eventData.chat) ? eventData.chat : [];
            if (eventData.dryRun) {
                if (preflightInFlight) {
                    preflightCapturedMessages = rawChat.slice();
                }
                return;
            }
            const wiList = latestActivatedChatKey === currentChatKey() ? latestActivatedWorldEntries.slice() : [];
            const rawMessages = rawChat.map(m => ({ role:m?.role, content:m?.content, tool_calls:m?.tool_calls }));
            later(async () => {
                const oai = (await loadOpenAi())?.oai_settings || getContext?.()?.chatCompletionSettings || {};
                return assembleChatCompletionSnapshot({
                    source:'liveTurn', rawMessages, worldEntriesRaw:wiList,
                    squashed:Boolean(oai?.squash_system_messages)
                });
            });
        });

        bind(types.GENERATE_AFTER_DATA, (generateData, dryRun) => {
            if (dryRun) return;
            const cur = getContext?.();
            if (!cur?.mainApi || cur.mainApi === 'openai') return;
            later(() => assembleFallbackSnapshot(generateData, true));
        });

        bind(types.CHAT_CHANGED, () => {
            discardPending();
            sessionChanges.clear();
            latestActivatedWorldEntries = [];
            latestActivatedChatKey = currentChatKey();
            notifyUpdate();
        });
    }

    function detachHostEvents() {
        discardPending();
        const c = getContext?.();
        const es = c?.eventSource;
        for (const [eventName, handler] of listeners.splice(0)) {
            try {
                if (typeof es?.removeListener === 'function') es.removeListener(eventName, handler);
                else if (typeof es?.off === 'function') es.off(eventName, handler);
            } catch { /* ignore */ }
        }
    }

    return {
        attachHostEvents,
        detachHostEvents,
        getCurrentViewState,
        runPreflightCheck,
        setPresetPromptEnabled,
        setWorldInfoEntryState,
        restoreSessionItem,
        restoreAllSessionChanges,
        openWorldInfoEditor,
        jumpToChatFloor,
        onUpdate(fn) {
            onSnapshotCallbacks.add(fn);
            return () => onSnapshotCallbacks.delete(fn);
        },
        getSessionChangeCount: () => sessionChanges.size,
        // Exposed for unit/smoke injection
        _recordLiveTurn: recordLiveTurn,
        _recordPreflight: recordPreflight,
    };
}
