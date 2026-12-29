/* Pure analysis engine for Context Lens (st-context-lens). Zero DOM, zero network, zero disk storage. */
import { t } from './i18n.js';

export const BUCKET_IDS = Object.freeze([
    'preset',
    'character',
    'worldInfo',
    'chatHistory',
    'personaExt',
]);

export const CHARACTER_IDENTIFIERS = new Set([
    'charDescription',
    'charPersonality',
    'scenario',
    'dialogueExamples',
]);

export const WORLD_INFO_IDENTIFIERS = new Set([
    'worldInfoBefore',
    'worldInfoAfter',
]);

export const PERSONA_EXT_IDENTIFIERS = new Set([
    'personaDescription',
    'PERSONA_DESCRIPTION',
    '1_memory',
    'summary',
    '2_floating_prompt',
    'authorsNote',
    'authorNote',
    '3_vectors',
    'vectorsMemory',
    '4_vectors_data_bank',
    'vectorsDataBank',
    'chromadb',
    'smartContext',
    'quietPrompt',
    'QUIET_PROMPT',
]);

export function cleanPreviewText(text, maxLen = 56) {
    const clean = String(text ?? '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!clean) return '';
    return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

/**
 * Classifies and produces human-readable localized metadata (including where-to-adjust hints)
 * for SillyTavern built-in memory/extension prompts and third-party plugin injections.
 */
export function describeExtensionSource(rawKey, meta = {}) {
    const key = String(rawKey || '').trim();
    const depth = Number.isFinite(Number(meta?.depth)) ? Number(meta.depth) : null;
    const isDepthPos = Boolean(meta?.isDepthPos || meta?.positionType === 'in_chat');

    const build = (bucket, nameKey, hintKey = '', extra = {}) => ({
        identifier: key ? key.replace(/\W+/g, '_') : 'ext_unknown',
        rawKey: key,
        bucket,
        nameKey,
        nameParams: extra.nameParams || {},
        name: nameKey ? t(nameKey, extra.nameParams || {}) : (extra.name || key || t('breakdown.untitledEntry')),
        hintKey,
        hintParams: extra.hintParams || {},
        sourceHint: hintKey ? t(hintKey, extra.hintParams || {}) : '',
        depth,
        isDepthPos,
        positionType: meta?.positionType || (isDepthPos ? 'in_chat' : 'in_prompt'),
    });

    if (key === '1_memory' || key === 'summary') {
        return build('personaExt', 'breakdown.itemSummary', 'sourceHint.summary');
    }
    if (key === '2_floating_prompt' || key === 'authorsNote' || key === 'authorNote') {
        return build('personaExt', 'breakdown.itemAuthorsNote', 'sourceHint.authorsNote');
    }
    if (key === '3_vectors' || key === 'vectorsMemory') {
        return build('personaExt', 'breakdown.itemVectorsMemory', 'sourceHint.vectorsMemory');
    }
    if (key === '4_vectors_data_bank' || key === 'vectorsDataBank') {
        return build('personaExt', 'breakdown.itemVectorsDataBank', 'sourceHint.vectorsDataBank');
    }
    if (key === 'chromadb' || key === 'smartContext') {
        return build('personaExt', 'breakdown.itemSmartContext', 'sourceHint.smartContext');
    }
    if (key === 'DEPTH_PROMPT' || /^DEPTH_PROMPT_/i.test(key)) {
        return build('character', 'breakdown.itemCharDepthPrompt', 'sourceHint.charDepthPrompt');
    }
    if (key === 'PERSONA_DESCRIPTION') {
        return build('personaExt', 'breakdown.itemPersonaDepth', 'sourceHint.persona');
    }
    if (key === 'personaDescription') {
        return build('personaExt', 'breakdown.itemPersona', 'sourceHint.persona');
    }
    if (key === 'QUIET_PROMPT' || key === 'quietPrompt') {
        return build('personaExt', 'breakdown.itemQuietPrompt', 'sourceHint.quietPrompt');
    }
    if (key === '__STORY_STRING__') {
        return build('preset', 'breakdown.itemStoryString', '');
    }
    if (/yantai[_-]?memory/i.test(key)) {
        return build('personaExt', 'breakdown.itemYantaiMemory', 'sourceHint.yantaiMemory');
    }
    if (/baibai|stbb/i.test(key)) {
        return build('personaExt', 'breakdown.itemBaiBaiExt', 'sourceHint.baiBaiExt');
    }
    if (/shujuku|memory[_-]?table|table[_-]?memory|chat[_-]?table|st[_-]?table/i.test(key)) {
        return build('personaExt', 'breakdown.itemTableMemory', 'sourceHint.tableMemory');
    }
    if (/summary|summarize|memory|recall|rag|vector|memoir/i.test(key)) {
        return build('personaExt', 'breakdown.itemMemoryExt', 'sourceHint.memoryExt', {
            nameParams: { key },
            hintParams: { key },
        });
    }
    return build('personaExt', '', 'sourceHint.genericExt', {
        name: `${t('breakdown.itemExtension')} (${key || '?'})`,
        hintParams: { key: key || '?' },
    });
}

export function resolveSegmentLabel(seg) {
    if (!seg) return t('breakdown.untitledEntry');
    if (seg.nameKey) return t(seg.nameKey, seg.nameParams || {});
    if (seg.name && String(seg.name).trim()) return String(seg.name).trim();
    return formatPromptDisplayName(seg.identifier, seg);
}

export function resolveSegmentHint(seg) {
    if (!seg) return '';
    if (seg.hintKey) return t(seg.hintKey, seg.hintParams || {});
    return String(seg.sourceHint || '');
}

/**
 * Lightweight fallback token estimator (used only when SillyTavern's native tokenizer count
 * isn't attached to a sub-item such as an individual World Info entry or chat floor).
 * CJK characters count ~0.85 tokens each; Latin/ASCII words ~0.28 tokens per char.
 */
export function estimateTokensRough(text) {
    const raw = String(text ?? '');
    if (!raw) return 0;
    let cjk = 0;
    let other = 0;
    for (let i = 0; i < raw.length; i++) {
        const code = raw.charCodeAt(i);
        if (
            (code >= 0x4e00 && code <= 0x9fff) ||
            (code >= 0x3400 && code <= 0x4dbf) ||
            (code >= 0x3040 && code <= 0x30ff) ||
            (code >= 0xac00 && code <= 0xd7af)
        ) {
            cjk += 1;
        } else {
            other += 1;
        }
    }
    return Math.max(1, Math.round(cjk * 0.85 + other * 0.28));
}

export function classifyPromptBucket(identifier, promptMeta = null) {
    const id = String(identifier || '').trim();
    if (id === 'chatHistory') return 'chatHistory';
    if (CHARACTER_IDENTIFIERS.has(id) || id === 'DEPTH_PROMPT' || /^DEPTH_PROMPT_/i.test(id)) return 'character';
    if (WORLD_INFO_IDENTIFIERS.has(id) || id.startsWith('worldInfo')) return 'worldInfo';
    if (PERSONA_EXT_IDENTIFIERS.has(id) || promptMeta?.extension === true) return 'personaExt';
    return 'preset';
}

export function formatPromptDisplayName(identifier, promptMeta = null) {
    const id = String(identifier || '').trim();
    if (promptMeta?.name && String(promptMeta.name).trim()) {
        return String(promptMeta.name).trim();
    }
    const builtinMap = {
        charDescription: 'breakdown.itemCharDesc',
        charPersonality: 'breakdown.itemCharPers',
        scenario: 'breakdown.itemScenario',
        dialogueExamples: 'breakdown.itemExamples',
        personaDescription: 'breakdown.itemPersona',
        worldInfoBefore: 'breakdown.itemWorldBefore',
        worldInfoAfter: 'breakdown.itemWorldAfter',
        worldInfoDepth: 'breakdown.itemWorldDepth',
        chatHistory: 'breakdown.itemChatHistory',
    };
    if (builtinMap[id]) return t(builtinMap[id]);
    if (PERSONA_EXT_IDENTIFIERS.has(id) || id === 'DEPTH_PROMPT' || /^DEPTH_PROMPT_/i.test(id) || promptMeta?.extension) {
        return describeExtensionSource(id, promptMeta || {}).name;
    }
    return id || t('breakdown.untitledEntry');
}

export function extractWorldEntryKeywords(entry) {
    const raw = Array.isArray(entry?.key)
        ? entry.key
        : typeof entry?.key === 'string'
            ? entry.key.split(',')
            : [];
    return raw.map(k => String(k ?? '').trim()).filter(Boolean);
}

export function normalizeWorldEntry(entry, tokensOverride = null) {
    const world = String(entry?.world || '').trim();
    const uid = entry?.uid !== undefined && entry?.uid !== null ? String(entry.uid) : '';
    const keywords = extractWorldEntryKeywords(entry);
    const comment = String(entry?.comment || '').trim();
    const fallbackTitle = keywords.slice(0, 2).join(', ') || t('breakdown.untitledEntry');
    const name = comment || fallbackTitle;
    const content = String(entry?.content || '');
    const tokens = Number.isFinite(Number(tokensOverride)) && Number(tokensOverride) >= 0
        ? Math.round(Number(tokensOverride))
        : estimateTokensRough(content);
    const position = Number(entry?.position ?? 0);
    const depth = Number.isFinite(Number(entry?.depth)) ? Number(entry.depth) : 4;
    const isDepthPos = position === 4; // ST world_info_position.atDepth === 4
    const constant = Boolean(entry?.constant);
    return {
        key: `wi:${world}:${uid}`,
        world,
        uid,
        name,
        tokens,
        constant,
        hasKeywords: keywords.length > 0,
        keywords,
        position,
        depth,
        isDepthPos,
        disable: Boolean(entry?.disable),
        contentPreview: content.trim().slice(0, 64),
    };
}

/**
 * Computes which non-hidden chat messages slid out of the context window.
 * Hidden (/hide, is_system === true) messages are excluded so they are never misreported as dropped.
 */
export function computeDroppedFloors({ chatMessages = [], sentChatCount = 0, contextBudget = 0, totalTokens = 0, maxReplyTokens = 0 } = {}) {
    const list = Array.isArray(chatMessages) ? chatMessages : [];
    const sendableIndices = [];
    for (let i = 0; i < list.length; i++) {
        const msg = list[i];
        if (!msg || msg.is_system) continue;
        sendableIndices.push(i);
    }
    const totalSendable = sendableIndices.length;
    const included = Math.max(0, Math.min(totalSendable, Math.round(Number(sentChatCount) || 0)));
    const droppedCount = Math.max(0, totalSendable - included);
    // Only flag as "slid out of context window" when context budget is actually close to full
    // (avoids false alarms on 2M-context models when a preset merges/skips a message or dryRun differs by 1).
    const safeBudget = Math.max(0, Number(contextBudget) || 0);
    const effectiveUsed = Math.max(0, Number(totalTokens) || 0) + Math.max(0, Number(maxReplyTokens) || 0);
    const nearBudgetCap = safeBudget === 0 ? droppedCount > 0 : effectiveUsed >= safeBudget * 0.75;
    const truncatedByBudget = droppedCount > 0 && nearBudgetCap;
    if (droppedCount === 0) {
        return {
            totalSendable,
            includedCount: included,
            droppedCount: 0,
            truncatedByBudget: false,
            firstDroppedFloor: null,
            lastDroppedFloor: null,
            includedIndices: sendableIndices,
            rangeLabel: '',
        };
    }
    const droppedIndices = sendableIndices.slice(0, droppedCount);
    const includedIndices = truncatedByBudget ? sendableIndices.slice(droppedCount) : sendableIndices;
    const firstDroppedFloor = droppedIndices[0];
    const lastDroppedFloor = droppedIndices[droppedIndices.length - 1];
    const rangeLabel = firstDroppedFloor === lastDroppedFloor
        ? `#${firstDroppedFloor}`
        : `#${firstDroppedFloor}–#${lastDroppedFloor}`;
    return {
        totalSendable,
        includedCount: truncatedByBudget ? included : totalSendable,
        droppedCount: truncatedByBudget ? droppedCount : 0,
        truncatedByBudget,
        firstDroppedFloor: truncatedByBudget ? firstDroppedFloor : null,
        lastDroppedFloor: truncatedByBudget ? lastDroppedFloor : null,
        includedIndices,
        rangeLabel: truncatedByBudget ? rangeLabel : '',
    };
}

/**
 * Extracts text from a Chat Completion message (supports string or multimodal content arrays).
 */
export function flattenMessageContent(content) {
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
        return content
            .map(part => {
                if (typeof part === 'string') return part;
                if (part && typeof part.text === 'string') return part.text;
                if (part && part.type === 'image_url') return '[image]';
                return '';
            })
            .filter(Boolean)
            .join('\n');
    }
    return '';
}

/**
 * Normalizes a Chat Completion message array into comparable text blocks.
 * When `squashSystem` is true, merges consecutive `system` role messages with `\n`
 * (mirroring SillyTavern openai.js `squashSystemMessages`) so dryRun=true previews
 * can be compared apples-to-apples against real dryRun=false turns with zero false cache alarms.
 */
export function normalizePromptMessagesForCache(rawMessages = [], { squashSystem = false } = {}) {
    const list = Array.isArray(rawMessages) ? rawMessages : [];
    const normalized = [];
    for (const msg of list) {
        if (!msg || typeof msg !== 'object') continue;
        const role = String(msg.role || 'system').toLowerCase();
        const text = flattenMessageContent(msg.content);
        if (!text && !msg.tool_calls) continue;
        if (squashSystem && role === 'system' && normalized.length > 0 && normalized[normalized.length - 1].role === 'system') {
            normalized[normalized.length - 1].text += `\n${text}`;
        } else {
            normalized.push({ role, text });
        }
    }
    return normalized;
}

function commonPrefixLength(a, b) {
    const max = Math.min(a.length, b.length);
    let i = 0;
    while (i < max && a.charCodeAt(i) === b.charCodeAt(i)) {
        i += 1;
    }
    return i;
}

/**
 * Compares two snapshots to measure prompt prefix cache stability and pinpoint the exact break.
 */
export function analyzePrefixCache(prevSnapshot, currSnapshot) {
    if (!currSnapshot) {
        return {
            status: 'empty',
            cachedTokens: 0,
            totalTokens: 0,
            cacheablePercent: 0,
            breakTokenOffset: 0,
            culprit: null,
            isPreview: false,
        };
    }
    if (!prevSnapshot) {
        return {
            status: 'single',
            cachedTokens: 0,
            totalTokens: currSnapshot.totalTokens || 0,
            cacheablePercent: 0,
            breakTokenOffset: 0,
            culprit: null,
            isPreview: currSnapshot.source === 'preflight',
        };
    }

    const useSquash = Boolean(prevSnapshot.squashed || currSnapshot.squashed || prevSnapshot.squashEnabled || currSnapshot.squashEnabled);
    const prevMsgs = normalizePromptMessagesForCache(prevSnapshot.rawMessages, { squashSystem: useSquash });
    const currMsgs = normalizePromptMessagesForCache(currSnapshot.rawMessages, { squashSystem: useSquash });

    const totalTokens = Math.max(1, currSnapshot.totalTokens || estimateTokensRough(currMsgs.map(m => m.text).join('\n')));
    if (!prevMsgs.length || !currMsgs.length) {
        return {
            status: 'single',
            cachedTokens: 0,
            totalTokens: currSnapshot.totalTokens || 0,
            cacheablePercent: 0,
            breakTokenOffset: 0,
            culprit: null,
            isPreview: currSnapshot.source === 'preflight',
        };
    }

    let matchedText = '';
    let diverged = false;
    let divergedCurrMsg = null;
    let divergedTailSnippet = '';
    const minLen = Math.min(prevMsgs.length, currMsgs.length);

    for (let i = 0; i < minLen; i++) {
        const pm = prevMsgs[i];
        const cm = currMsgs[i];
        if (pm.role === cm.role && pm.text === cm.text) {
            matchedText += `${cm.text}\n`;
            continue;
        }
        diverged = true;
        divergedCurrMsg = cm;
        if (pm.role === cm.role) {
            const prefLen = commonPrefixLength(pm.text, cm.text);
            if (prefLen > 0) {
                matchedText += cm.text.slice(0, prefLen);
            }
            divergedTailSnippet = cm.text.slice(Math.max(0, prefLen - 16), prefLen + 140);
        } else {
            divergedTailSnippet = cm.text.slice(0, 140);
        }
        break;
    }

    const rawCurrAllText = currMsgs.map(m => m.text).join('\n');
    const rawMatchedEst = estimateTokensRough(matchedText);
    const rawTotalEst = Math.max(1, estimateTokensRough(rawCurrAllText));
    const ratio = Math.max(0, Math.min(1, rawMatchedEst / rawTotalEst));
    const cachedTokens = Math.min(totalTokens, Math.round(totalTokens * ratio));
    const cacheablePercent = Math.round((cachedTokens / totalTokens) * 100);
    const breakTokenOffset = cachedTokens;

    // Healthy if >= 75% of the prompt prefix stayed stable (normal chat growth only appends at the end)
    if (!diverged || cacheablePercent >= 75) {
        return {
            status: 'healthy',
            cachedTokens,
            totalTokens,
            cacheablePercent,
            breakTokenOffset,
            culprit: null,
            isPreview: currSnapshot.source === 'preflight',
        };
    }

    // Identify the exact culprit at the divergence point:
    // 1) First check whether a top-positioned World Info entry's content directly matches the diverging text
    let culprit = null;
    const prevDropped = prevSnapshot.dropped?.droppedCount || 0;
    const currDropped = currSnapshot.dropped?.droppedCount || 0;
    const divergedNeedle = divergedTailSnippet.trim();

    if (divergedNeedle) {
        const topWorldMatches = (currSnapshot.worldEntries || []).filter(w => !w.isDepthPos);
        const directWi = topWorldMatches.find(w => {
            const probe = String(w.contentPreview || '').trim();
            return probe.length >= 6 && (divergedNeedle.includes(probe) || probe.includes(divergedNeedle.slice(0, 24)));
        });
        if (directWi) {
            culprit = { kind: 'worldTop', name: directWi.name };
        }
    }

    // 2) Next check whether a top-positioned World Info entry was newly added or changed tokens between turns
    if (!culprit) {
        const prevWiMap = new Map((prevSnapshot.worldEntries || []).map(w => [w.key, w]));
        const changedTopWi = (currSnapshot.worldEntries || []).find(w => {
            if (w.isDepthPos) return false;
            const prevW = prevWiMap.get(w.key);
            return !prevW || prevW.tokens !== w.tokens || (prevW.contentPreview && prevW.contentPreview !== w.contentPreview);
        });
        if (changedTopWi && breakTokenOffset <= (currSnapshot.buckets?.preset?.tokens || 0) + (currSnapshot.buckets?.worldInfo?.tokens || 0) + (currSnapshot.buckets?.character?.tokens || 0)) {
            culprit = { kind: 'worldTop', name: changedTopWi.name };
        }
    }

    // 3) Otherwise walk orderedSegments at breakTokenOffset
    if (!culprit) {
        let running = 0;
        let hitSegment = null;
        for (const seg of currSnapshot.orderedSegments || []) {
            const segEnd = running + (seg.tokens || 0);
            if (breakTokenOffset <= segEnd) {
                hitSegment = seg;
                break;
            }
            running = segEnd;
        }

        if (hitSegment) {
            if (hitSegment.bucket === 'chatHistory' && currDropped > prevDropped) {
                culprit = { kind: 'historyShift', name: hitSegment.name };
            } else if (hitSegment.bucket === 'worldInfo') {
                const topWi = (currSnapshot.worldEntries || []).find(w => !w.isDepthPos) || currSnapshot.worldEntries?.[0];
                culprit = { kind: 'worldTop', name: topWi?.name || hitSegment.name };
            } else if (hitSegment.bucket === 'preset') {
                culprit = { kind: 'presetTop', name: hitSegment.name };
            } else if (hitSegment.bucket === 'character' || hitSegment.bucket === 'personaExt') {
                culprit = { kind: 'character', name: hitSegment.name };
            } else {
                culprit = { kind: 'generic', name: hitSegment.name };
            }
        } else if (currDropped > prevDropped) {
            culprit = { kind: 'historyShift', name: t('bucket.chatHistory') };
        } else {
            const previewSnippet = divergedCurrMsg?.text?.trim().slice(0, 28) || t('common.unknown');
            culprit = { kind: 'generic', name: previewSnippet };
        }
    }

    return {
        status: 'warn',
        cachedTokens,
        totalTokens,
        cacheablePercent,
        breakTokenOffset,
        culprit,
        isPreview: currSnapshot.source === 'preflight',
    };
}

/**
 * Token-conserving decomposition of SillyTavern's `chatHistory` MessageCollection.
 * SillyTavern's `populationInjectionPrompts` splices all @D World Info, @D Preset prompts,
 * and `IN_CHAT` extension prompts (Summarize, Author's Note, Vectors, memory plugins, etc.)
 * into `messages` before `populateChatHistory`, causing `chatHistory` to swallow their tokens.
 * This pure function reallocates those tokens into their true buckets without ever changing
 * the total token count or letting `chatHistory` drop below real sent floors.
 */
export function reconcileInChatInjections({
    promptSegments = [],
    worldEntries = [],
    depthPresets = [],
    inChatExtensions = [],
    injectedMessages = [],
    realFloorsTokens = 0,
    controlTokens = 0,
    hasCollectionDetail = false,
} = {}) {
    const segments = Array.isArray(promptSegments) ? promptSegments.map(s => ({ ...s })) : [];
    const histIdx = segments.findIndex(s => s && s.identifier === 'chatHistory');
    if (histIdx < 0) return { segments, movedTokens: 0 };

    const histSeg = segments[histIdx];
    const origChatTokens = Math.max(0, Math.round(Number(histSeg.tokens) || 0));
    if (origChatTokens <= 0) return { segments, movedTokens: 0 };

    const injectedList = Array.isArray(injectedMessages) ? injectedMessages : [];
    const injectedSum = injectedList.reduce((sum, m) => sum + Math.max(0, Math.round(Number(m?.tokens) || 0)), 0);

    let budget = 0;
    if (hasCollectionDetail) {
        budget = Math.min(origChatTokens, injectedSum);
    } else {
        const floorTok = Math.max(0, Math.round(Number(realFloorsTokens) || 0));
        const ctrlTok = Math.max(0, Math.round(Number(controlTokens) || 0));
        budget = Math.max(0, origChatTokens - floorTok - ctrlTok);
    }

    if (budget <= 0) return { segments, movedTokens: 0 };

    let remaining = budget;
    let deducted = 0;
    const added = [];
    const knownTextProbes = [];

    const takeBudget = desired => {
        const want = Math.max(0, Math.round(Number(desired) || 0));
        const moved = Math.min(remaining, want);
        if (moved > 0) {
            remaining -= moved;
            deducted += moved;
        }
        return moved;
    };

    // 1. Depth World Info (@D entries)
    const wiList = Array.isArray(worldEntries) ? worldEntries : [];
    const depthWiEntries = wiList.filter(w => w && w.isDepthPos && (Number(w.tokens) || 0) > 0);
    let depthWiTokens = depthWiEntries.reduce((sum, w) => sum + Math.max(0, Math.round(Number(w.tokens) || 0)), 0);
    for (const w of depthWiEntries) {
        if (w.contentPreview && w.contentPreview.length >= 8) knownTextProbes.push(w.contentPreview.slice(0, 28));
    }

    const extList = Array.isArray(inChatExtensions) ? inChatExtensions : [];
    const customWiExts = extList.filter(e => e && e.isCustomDepthWi);
    if (depthWiTokens <= 0 && customWiExts.length > 0) {
        depthWiTokens = customWiExts.reduce((sum, e) => sum + Math.max(0, Math.round(Number(e.tokens) || 0)), 0);
    }
    for (const e of customWiExts) {
        if (e.rawProbe) knownTextProbes.push(e.rawProbe);
    }

    if (depthWiTokens > 0 && remaining > 0) {
        const moved = takeBudget(depthWiTokens);
        if (moved > 0) {
            added.push({
                identifier: 'worldInfoDepth',
                nameKey: 'breakdown.itemWorldDepth',
                name: t('breakdown.itemWorldDepth'),
                bucket: 'worldInfo',
                tokens: moved,
                marker: true,
                systemPrompt: true,
                extension: false,
                enabled: true,
                isDepthPos: true,
                positionType: 'in_chat',
            });
        }
    }

    // 2. Depth Preset entries (injection_position === ABSOLUTE)
    const sortedDepthPresets = (Array.isArray(depthPresets) ? depthPresets : [])
        .filter(p => p && (Number(p.tokens) || 0) > 0)
        .sort((a, b) => (b.tokens || 0) - (a.tokens || 0));

    for (const dp of sortedDepthPresets) {
        if (remaining <= 0) break;
        const moved = takeBudget(dp.tokens);
        if (moved <= 0) continue;
        if (dp.rawProbe) knownTextProbes.push(dp.rawProbe);
        added.push({
            identifier: String(dp.identifier || ''),
            name: String(dp.name || dp.identifier || t('breakdown.untitledEntry')),
            bucket: 'preset',
            tokens: moved,
            marker: Boolean(dp.marker),
            systemPrompt: Boolean(dp.systemPrompt),
            extension: false,
            enabled: dp.enabled !== false,
            isDepthPos: true,
            depth: Number.isFinite(Number(dp.depth)) ? Number(dp.depth) : 4,
            positionType: 'in_chat',
        });
    }

    // 3. In-chat Extension & Memory Prompts (Summarize, Author's Note, Vectors, third-party memory/table plugins, etc.)
    const sortedExts = extList
        .filter(e => e && !e.isCustomDepthWi && (Number(e.tokens) || 0) > 0)
        .sort((a, b) => (b.tokens || 0) - (a.tokens || 0));

    for (const ext of sortedExts) {
        if (remaining <= 0) break;
        const moved = takeBudget(ext.tokens);
        if (moved <= 0) continue;
        if (ext.rawProbe) knownTextProbes.push(ext.rawProbe);
        const desc = describeExtensionSource(ext.rawKey || ext.identifier, {
            depth: ext.depth,
            isDepthPos: true,
            positionType: 'in_chat',
        });
        added.push({
            identifier: desc.identifier,
            sourceKey: desc.rawKey,
            nameKey: desc.nameKey,
            nameParams: desc.nameParams,
            name: desc.name,
            hintKey: desc.hintKey,
            hintParams: desc.hintParams,
            sourceHint: desc.sourceHint,
            bucket: desc.bucket,
            tokens: moved,
            marker: false,
            systemPrompt: false,
            extension: true,
            enabled: true,
            isDepthPos: true,
            depth: desc.depth,
            positionType: 'in_chat',
            preview: ext.preview || '',
        });
    }

    // 4. Residual unattributed in-chat system injections (e.g. generate_interceptor / TavernHelper scripts)
    if (remaining >= 15 && injectedList.length > 0) {
        const unmatched = injectedList
            .filter(m => {
                const tok = Math.max(0, Math.round(Number(m?.tokens) || 0));
                if (tok <= 0) return false;
                const body = String(m?.content || '');
                if (!body) return true;
                return !knownTextProbes.some(probe => probe && probe.length >= 8 && body.includes(probe));
            })
            .sort((a, b) => (b.tokens || 0) - (a.tokens || 0));

        const pool = unmatched.length > 0
            ? unmatched
            : [...injectedList].sort((a, b) => (b.tokens || 0) - (a.tokens || 0));

        for (let i = 0; i < Math.min(pool.length, 6) && remaining >= 15; i += 1) {
            const msg = pool[i];
            const moved = takeBudget(i === Math.min(pool.length, 6) - 1 ? remaining : (msg.tokens || remaining));
            if (moved <= 0) continue;
            added.push({
                identifier: `inChatInjection_${i + 1}`,
                sourceKey: '',
                nameKey: 'breakdown.itemInChatUnknown',
                nameParams: {},
                name: t('breakdown.itemInChatUnknown'),
                hintKey: 'sourceHint.inChatUnknown',
                hintParams: {},
                sourceHint: t('sourceHint.inChatUnknown'),
                bucket: 'personaExt',
                tokens: moved,
                marker: false,
                systemPrompt: false,
                extension: true,
                enabled: true,
                isDepthPos: true,
                depth: null,
                positionType: 'in_chat',
                preview: cleanPreviewText(msg.content || '', 64),
            });
        }
    }

    histSeg.tokens = Math.max(0, origChatTokens - deducted);
    // Insert added depth segments right next to chatHistory to preserve rough prompt order
    segments.splice(histIdx + 1, 0, ...added);
    return { segments, movedTokens: deducted };
}

/**
 * Builds a complete normalized Snapshot from PromptManager + WorldInfo + Chat inputs.
 */
export function buildContextSnapshot({
    source = 'liveTurn',
    timestamp = Date.now(),
    chatKey = '',
    apiType = 'openai',
    contextBudget = 0,
    maxReplyTokens = 0,
    squashEnabled = false,
    squashed = false,
    rawMessages = [],
    promptSegments = [],
    worldEntries = [],
    chatHistoryFloors = [],
    dropped = null,
    totalTokensOverride = null,
} = {}) {
    const buckets = {
        preset: { id: 'preset', tokens: 0, percent: 0, items: [] },
        character: { id: 'character', tokens: 0, percent: 0, items: [] },
        worldInfo: { id: 'worldInfo', tokens: 0, percent: 0, items: [] },
        chatHistory: { id: 'chatHistory', tokens: 0, percent: 0, items: [] },
        personaExt: { id: 'personaExt', tokens: 0, percent: 0, items: [] },
    };

    const orderedSegments = [];
    let segmentSum = 0;

    for (const seg of Array.isArray(promptSegments) ? promptSegments : []) {
        const tokens = Math.max(0, Math.round(Number(seg.tokens) || 0));
        const identifier = String(seg.identifier || '');
        const bucketId = BUCKET_IDS.includes(seg.bucket) ? seg.bucket : classifyPromptBucket(identifier, seg);
        const shouldEnrichExt = (
            !seg.nameKey &&
            !seg.hintKey &&
            (bucketId === 'personaExt' || seg.extension || identifier === 'DEPTH_PROMPT' || /^DEPTH_PROMPT_/i.test(identifier))
        );
        const extDesc = shouldEnrichExt
            ? describeExtensionSource(seg.sourceKey || identifier, {
                depth: seg.depth,
                isDepthPos: seg.isDepthPos,
                positionType: seg.positionType,
            })
            : null;
        const item = {
            identifier,
            sourceKey: String(seg.sourceKey || extDesc?.rawKey || ''),
            nameKey: String(seg.nameKey || extDesc?.nameKey || ''),
            nameParams: seg.nameParams || extDesc?.nameParams || {},
            name: String(seg.name || extDesc?.name || formatPromptDisplayName(identifier, seg)),
            hintKey: String(seg.hintKey || extDesc?.hintKey || ''),
            hintParams: seg.hintParams || extDesc?.hintParams || {},
            sourceHint: String(seg.sourceHint || extDesc?.sourceHint || ''),
            preview: String(seg.preview || ''),
            bucket: bucketId,
            tokens,
            marker: Boolean(seg.marker),
            systemPrompt: Boolean(seg.systemPrompt),
            extension: Boolean(seg.extension),
            enabled: seg.enabled !== false,
            isDepthPos: Boolean(seg.isDepthPos),
            depth: Number.isFinite(Number(seg.depth)) ? Number(seg.depth) : null,
            positionType: String(seg.positionType || (seg.isDepthPos ? 'in_chat' : '')),
        };
        orderedSegments.push(item);
        if (tokens > 0 || bucketId === 'chatHistory') {
            buckets[bucketId].items.push(item);
        }
        buckets[bucketId].tokens += tokens;
        segmentSum += tokens;
    }

    const totalTokens = Number.isFinite(Number(totalTokensOverride)) && Number(totalTokensOverride) > 0
        ? Math.round(Number(totalTokensOverride))
        : segmentSum;

    const denom = Math.max(1, totalTokens);
    for (const id of BUCKET_IDS) {
        buckets[id].percent = totalTokens > 0 ? Math.round((buckets[id].tokens / denom) * 100) : 0;
    }

    const safeBudget = Math.max(0, Math.round(Number(contextBudget) || 0));
    const fillPercent = safeBudget > 0 ? Math.min(999, Math.round((totalTokens / safeBudget) * 100)) : 0;

    const normalizedWorldEntries = (Array.isArray(worldEntries) ? worldEntries : [])
        .map(w => (w && typeof w.hasKeywords === 'boolean' ? w : normalizeWorldEntry(w)))
        .sort((a, b) => b.tokens - a.tokens);

    const normalizedFloors = (Array.isArray(chatHistoryFloors) ? chatHistoryFloors : [])
        .map(f => ({
            floorId: Number(f.floorId),
            isUser: Boolean(f.isUser),
            speaker: String(f.speaker || ''),
            snippet: String(f.snippet || ''),
            tokens: Math.max(0, Math.round(Number(f.tokens) || 0)),
        }))
        .sort((a, b) => b.tokens - a.tokens);

    let userCount = 0;
    let userTokens = 0;
    let charCount = 0;
    let charTokens = 0;
    for (const f of normalizedFloors) {
        if (f.isUser) {
            userCount += 1;
            userTokens += f.tokens;
        } else {
            charCount += 1;
            charTokens += f.tokens;
        }
    }

    return {
        source,
        timestamp,
        chatKey: String(chatKey || ''),
        apiType: String(apiType || 'openai'),
        contextBudget: safeBudget,
        maxReplyTokens: Math.max(0, Math.round(Number(maxReplyTokens) || 0)),
        totalTokens,
        fillPercent,
        squashEnabled: Boolean(squashEnabled),
        squashed: Boolean(squashed),
        rawMessages: Array.isArray(rawMessages) ? rawMessages : [],
        orderedSegments,
        buckets,
        worldEntries: normalizedWorldEntries,
        chatHistoryFloors: normalizedFloors,
        chatHistoryStats: { userCount, userTokens, charCount, charTokens },
        dropped: dropped || {
            totalSendable: normalizedFloors.length,
            includedCount: normalizedFloors.length,
            droppedCount: 0,
            firstDroppedFloor: null,
            lastDroppedFloor: null,
            rangeLabel: '',
        },
    };
}

/**
 * Builds the ranked "Heavyweights & Trim" action list with strict safety guards:
 * - Preset system marker slots (marker: true) are NEVER offered as disableable.
 * - World Info [To Green] is ONLY enabled when entry.constant === true AND entry.hasKeywords === true.
 * - Session-trimmed/converted items stay pinned with a [Restore] action even after a pre-flight refresh.
 */
export function buildHeavyweightItems(snapshot, sessionChanges = new Map(), filter = 'all', { limit = 0 } = {}) {
    if (!snapshot) return [];
    const items = [];
    const seenKeys = new Set();

    // 1. Preset prompts (strictly exclude marker: true system slots!)
    if (filter === 'all' || filter === 'preset') {
        for (const seg of snapshot.buckets?.preset?.items || []) {
            if (seg.marker || !seg.identifier) continue;
            if (seg.tokens <= 0) continue;
            const key = `preset:${seg.identifier}`;
            if (seenKeys.has(key)) continue;
            seenKeys.add(key);
            const change = sessionChanges.get(key) || null;
            items.push({
                key,
                category: 'preset',
                identifier: seg.identifier,
                name: resolveSegmentLabel(seg),
                nameKey: seg.nameKey || '',
                nameParams: seg.nameParams || {},
                tokens: seg.tokens,
                percent: snapshot.totalTokens > 0 ? Math.round((seg.tokens / snapshot.totalTokens) * 100) : 0,
                isDepthPos: Boolean(seg.isDepthPos),
                depth: seg.depth,
                canDisable: true,
                canConvertToGreen: false,
                needsKeywordsFirst: false,
                canEdit: false,
                canJump: false,
                sessionState: change?.state || '',
            });
        }
    }

    // 2. Activated World Info entries
    if (filter === 'all' || filter === 'worldInfo') {
        for (const wi of snapshot.worldEntries || []) {
            if (wi.tokens <= 0) continue;
            const key = wi.key;
            if (seenKeys.has(key)) continue;
            seenKeys.add(key);
            const change = sessionChanges.get(key) || null;
            const isConstant = change?.state === 'converted_green' ? false : wi.constant;
            items.push({
                key,
                category: 'worldInfo',
                world: wi.world,
                uid: wi.uid,
                name: wi.name,
                tokens: wi.tokens,
                percent: snapshot.totalTokens > 0 ? Math.round((wi.tokens / snapshot.totalTokens) * 100) : 0,
                constant: isConstant,
                hasKeywords: wi.hasKeywords,
                isDepthPos: wi.isDepthPos,
                depth: wi.depth,
                canDisable: Boolean(wi.world && wi.uid !== ''),
                // Safety lock: ONLY allow 1-click Blue -> Green when keywords are actually configured!
                canConvertToGreen: Boolean(wi.world && wi.uid !== '' && isConstant && wi.hasKeywords),
                needsKeywordsFirst: Boolean(wi.world && wi.uid !== '' && isConstant && !wi.hasKeywords),
                canEdit: Boolean(wi.world),
                canJump: false,
                sessionState: change?.state || '',
            });
        }
    }

    // 3. All sent chat floors in current context window (no silent 12-item truncation)
    if (filter === 'all' || filter === 'chatHistory') {
        for (const fl of (snapshot.chatHistoryFloors || [])) {
            if (fl.tokens <= 0) continue;
            const key = `floor:${fl.floorId}`;
            if (seenKeys.has(key)) continue;
            seenKeys.add(key);
            items.push({
                key,
                category: 'chatHistory',
                floorId: fl.floorId,
                isUser: fl.isUser,
                speaker: fl.speaker,
                name: fl.snippet || `#${fl.floorId}`,
                tokens: fl.tokens,
                percent: snapshot.totalTokens > 0 ? Math.round((fl.tokens / snapshot.totalTokens) * 100) : 0,
                canDisable: false,
                canConvertToGreen: false,
                needsKeywordsFirst: false,
                canEdit: false,
                canJump: true,
                sessionState: '',
            });
        }
    }

    // 4. Persona, Memory & Extension Injections (read-only breakdown with source & where-to-adjust hints)
    if (filter === 'all' || filter === 'personaExt') {
        let extIdx = 0;
        for (const seg of snapshot.buckets?.personaExt?.items || []) {
            if (seg.tokens <= 0) continue;
            extIdx += 1;
            const key = `ext:${seg.identifier || extIdx}:${seg.depth ?? 'top'}:${extIdx}`;
            seenKeys.add(key);
            items.push({
                key,
                category: 'personaExt',
                identifier: seg.identifier || '',
                sourceKey: seg.sourceKey || '',
                nameKey: seg.nameKey || '',
                nameParams: seg.nameParams || {},
                name: resolveSegmentLabel(seg),
                hintKey: seg.hintKey || '',
                hintParams: seg.hintParams || {},
                sourceHint: resolveSegmentHint(seg),
                preview: seg.preview || '',
                isDepthPos: Boolean(seg.isDepthPos),
                depth: seg.depth,
                positionType: seg.positionType || '',
                tokens: seg.tokens,
                percent: snapshot.totalTokens > 0 ? Math.round((seg.tokens / snapshot.totalTokens) * 100) : 0,
                canDisable: false,
                canConvertToGreen: false,
                needsKeywordsFirst: false,
                canEdit: false,
                canJump: false,
                sessionState: '',
            });
        }
    }

    // 5. Preserve session-modified items that dropped to 0 tokens after a pre-flight re-run so [Restore] stays accessible
    for (const [key, change] of sessionChanges.entries()) {
        if (seenKeys.has(key)) continue;
        if (filter !== 'all' && change.category !== filter) continue;
        items.push({
            key,
            category: change.category,
            identifier: change.identifier || '',
            world: change.world || '',
            uid: change.uid || '',
            name: change.name || key,
            tokens: change.originalTokens || 0,
            percent: 0,
            constant: change.state === 'converted_green' ? false : Boolean(change.prevConstant),
            hasKeywords: Boolean(change.hasKeywords),
            isDepthPos: Boolean(change.isDepthPos),
            depth: change.depth ?? 4,
            canDisable: true,
            canConvertToGreen: false,
            needsKeywordsFirst: false,
            canEdit: change.category === 'worldInfo' && Boolean(change.world),
            canJump: false,
            sessionState: change.state,
        });
    }

    items.sort((a, b) => {
        const aTrimmed = a.sessionState ? 1 : 0;
        const bTrimmed = b.sessionState ? 1 : 0;
        if (aTrimmed !== bTrimmed) return aTrimmed - bTrimmed;
        return b.tokens - a.tokens;
    });

    return limit > 0 ? items.slice(0, limit) : items;
}

/**
 * Formats a clean, redacted plain-text summary (no secrets, URLs, or full private message bodies).
 */
export function formatRedactedSummary(snapshot, cacheDiag) {
    if (!snapshot) return '';
    const lines = [];
    lines.push(`[${t('brand.name')} · ${t(`source.${snapshot.source}`)}]`);
    if (snapshot.contextBudget > 0) {
        lines.push(`${t('overview.usageLabel')}: ${snapshot.totalTokens.toLocaleString()} / ${snapshot.contextBudget.toLocaleString()} tok (${snapshot.fillPercent}%)`);
    } else {
        lines.push(`${t('overview.usageLabel')}: ${snapshot.totalTokens.toLocaleString()} tok`);
    }
    if (snapshot.maxReplyTokens > 0) {
        lines.push(t('overview.replyReserve', { tokens: snapshot.maxReplyTokens.toLocaleString() }));
    }
    lines.push('');
    for (const id of BUCKET_IDS) {
        const b = snapshot.buckets[id];
        lines.push(`- ${t(`bucket.${id}`)}: ${b.tokens.toLocaleString()} tok (${b.percent}%)`);
    }
    if (snapshot.dropped?.droppedCount > 0) {
        lines.push(`- ${t('overview.droppedFloors', { count: snapshot.dropped.droppedCount, range: snapshot.dropped.rangeLabel })}`);
    }
    if (cacheDiag && (cacheDiag.status === 'healthy' || cacheDiag.status === 'warn')) {
        lines.push('');
        if (cacheDiag.status === 'healthy') {
            lines.push(`${t('cache.title')}: ${t('cache.healthy', { percent: cacheDiag.cacheablePercent, cached: cacheDiag.cachedTokens.toLocaleString(), total: cacheDiag.totalTokens.toLocaleString() })}`);
        } else {
            lines.push(`${t('cache.title')}: ${t('cache.warnTitle', { offset: cacheDiag.breakTokenOffset.toLocaleString(), percent: cacheDiag.cacheablePercent })}`);
        }
    }
    const top = buildHeavyweightItems(snapshot, new Map(), 'all', { limit: 8 });
    if (top.length > 0) {
        lines.push('');
        lines.push(`${t('tab.diet')} (Top ${top.length}):`);
        for (const item of top) {
            const tag = item.category === 'worldInfo'
                ? (item.constant ? `[${t('diet.badgeConstant')}]` : `[${t('diet.badgeKeyword')}]`)
                : item.category === 'chatHistory'
                    ? `[${t('diet.badgeFloor', { id: item.floorId })}]`
                    : item.category === 'personaExt'
                        ? `[${t('filter.personaExt')}]`
                        : `[${t('filter.preset')}]`;
            lines.push(`- ${tag} ${item.name}: ${item.tokens.toLocaleString()} tok`);
        }
    }
    return lines.join('\n');
}
