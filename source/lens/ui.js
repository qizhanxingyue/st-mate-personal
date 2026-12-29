/* Yantai "无痕寄生 · 书卷秩序" Dialog UI for Context Lens (st-context-lens).
 * 100% SmartTheme adaptive, zero colorful emojis, zero nested card clutter, full EN/ZH live switching.
 */
import {
    BUCKET_IDS,
    analyzePrefixCache,
    buildHeavyweightItems,
    formatRedactedSummary,
    resolveSegmentHint,
    resolveSegmentLabel,
} from './analyzer.js';
import { createIcon } from './icons.js';
import { getActiveLang, t } from './i18n.js';

function el(tag, className = '', text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

function fmtNum(n) {
    const num = Math.round(Number(n) || 0);
    try {
        return num.toLocaleString(getActiveLang() === 'zh' ? 'zh-CN' : 'en-US');
    } catch {
        return String(num);
    }
}

export function createLensDialog({ bridge, getLangPref, setLangPref, onNotice }) {
    let dialogEl = null;
    let activeTab = 'breakdown'; // 'breakdown' (default left) | 'diet' (right)
    let dietFilter = 'all'; // 'all' | 'preset' | 'worldInfo' | 'chatHistory'
    const expandedDietFilters = new Set();
    let breakdownFloorsExpanded = false;
    let preflightBusy = false;
    let statusNotice = null; // { key, params, tone }
    let unsubBridge = null;

    function setNotice(key, params = {}, tone = 'muted') {
        if (!key) {
            statusNotice = null;
            return;
        }
        statusNotice = { key, params, tone };
        if (typeof onNotice === 'function') onNotice(t(key, params), tone);
    }

    function close() {
        if (dialogEl && dialogEl.open) {
            dialogEl.close();
        }
    }

    function buildCacheDiagnosisMessage(cacheDiag) {
        if (!cacheDiag || cacheDiag.status === 'empty') {
            return { dot: 'muted', headline: t('cache.waiting'), detail: '' };
        }
        if (cacheDiag.status === 'single') {
            return { dot: 'muted', headline: t('cache.singleTurn'), detail: '' };
        }
        if (cacheDiag.status === 'healthy') {
            return {
                dot: 'ok',
                headline: t('cache.healthy', {
                    percent: cacheDiag.cacheablePercent,
                    cached: fmtNum(cacheDiag.cachedTokens),
                    total: fmtNum(cacheDiag.totalTokens),
                }),
                detail: t('cache.healthyHint'),
            };
        }
        const headline = t('cache.warnTitle', {
            offset: fmtNum(cacheDiag.breakTokenOffset),
            percent: cacheDiag.cacheablePercent,
        });
        const culprit = cacheDiag.culprit;
        let detail = '';
        if (culprit?.kind === 'worldTop') {
            detail = t('cache.warnCauseWorldTop', { name: culprit.name });
        } else if (culprit?.kind === 'presetTop') {
            detail = t('cache.warnCausePresetTop', { name: culprit.name });
        } else if (culprit?.kind === 'character') {
            detail = t('cache.warnCauseCharacter');
        } else if (culprit?.kind === 'historyShift') {
            detail = t('cache.warnCauseHistoryShift');
        } else {
            detail = t('cache.warnCauseGeneric', {
                name: culprit?.name || t('common.unknown'),
                offset: fmtNum(cacheDiag.breakTokenOffset),
            });
        }
        return { dot: 'warn', headline, detail };
    }

    async function handlePreflightClick() {
        if (preflightBusy) return;
        preflightBusy = true;
        setNotice('');
        render();
        const res = await bridge.runPreflightCheck();
        preflightBusy = false;
        if (res.ok) {
            setNotice('overview.preflightDone', { tokens: fmtNum(res.snapshot?.totalTokens || 0) }, 'ok');
        } else {
            setNotice('overview.preflightFailed', { reason: res.reason || t('common.unknown') }, 'warn');
        }
        render();
    }

    async function handleCopySummary(snapshot, cacheDiag) {
        const text = formatRedactedSummary(snapshot, cacheDiag);
        if (!text) return;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                setNotice('breakdown.copiedToast', {}, 'ok');
                render();
                return;
            }
        } catch { /* fall through */ }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            setNotice(ok ? 'breakdown.copiedToast' : 'breakdown.copyFailed', {}, ok ? 'ok' : 'warn');
            render();
        } catch {
            setNotice('breakdown.copyFailed', {}, 'warn');
            render();
        }
    }

    function renderOverviewSection(snapshot, hasChat) {
        const sec = el('section', 'scl-section scl-overview');

        const topRow = el('div', 'scl-overview-top');
        const metricCol = el('div', 'scl-metric-col');
        const labelRow = el('div', 'scl-metric-label-row');
        labelRow.append(el('span', 'scl-kicker', t('overview.usageLabel')));
        if (snapshot) {
            const srcPill = el('span', `scl-source-pill is-${snapshot.source}`, t(`source.${snapshot.source}`));
            labelRow.append(srcPill);
        }
        metricCol.append(labelRow);

        const bigRow = el('div', 'scl-metric-big-row');
        if (snapshot) {
            bigRow.append(
                el('strong', 'scl-metric-num', fmtNum(snapshot.totalTokens)),
                el('span', 'scl-metric-budget', ` ${t('common.tokensShort')}`),
            );
        } else {
            bigRow.append(el('span', 'scl-metric-empty', t('source.empty')));
        }
        metricCol.append(bigRow);

        if (snapshot && (snapshot.contextBudget > 0 || snapshot.maxReplyTokens > 0)) {
            const metaParts = [];
            if (snapshot.contextBudget > 0) {
                metaParts.push(t('overview.budgetMeta', { budget: fmtNum(snapshot.contextBudget), percent: snapshot.fillPercent }));
            }
            if (snapshot.maxReplyTokens > 0) {
                metaParts.push(t('overview.replyReserve', { tokens: fmtNum(snapshot.maxReplyTokens) }));
            }
            metricCol.append(el('div', 'scl-metric-sub', metaParts.join(' · ')));
        }

        const preflightBtn = el(
            'button',
            `scl-btn scl-btn-accent scl-preflight-btn${preflightBusy ? ' is-busy' : ''}`,
            preflightBusy ? t('overview.preflightRunning') : t('overview.preflightBtn'),
        );
        preflightBtn.type = 'button';
        preflightBtn.disabled = preflightBusy || !hasChat;
        preflightBtn.title = hasChat ? t('overview.preflightTitle') : t('overview.preflightNoChat');
        preflightBtn.addEventListener('click', handlePreflightClick);

        topRow.append(metricCol, preflightBtn);
        sec.append(topRow);

        if (!snapshot) {
            const emptyBox = el('div', 'scl-empty-guide');
            emptyBox.append(
                el('div', 'scl-empty-title', t('overview.noSnapshotTitle')),
                el('p', 'scl-empty-body', hasChat ? t('overview.noSnapshotBody') : t('overview.preflightNoChat')),
            );
            sec.append(emptyBox);
            return sec;
        }

        // 5-segment composition bar (always fills 100% of totalTokens so proportions stay clear even on 2M-token caps)
        const barWrap = el('div', 'scl-seg-bar');
        barWrap.setAttribute('role', 'img');
        barWrap.setAttribute('aria-label', t('overview.usageLabel'));
        const totalForBar = Math.max(1, snapshot.totalTokens);

        for (const id of BUCKET_IDS) {
            const b = snapshot.buckets[id];
            if (!b || b.tokens <= 0) continue;
            const widthPct = Math.max(1.5, (b.tokens / totalForBar) * 100);
            const seg = el('div', `scl-seg scl-seg-${id}`);
            seg.style.width = `${widthPct.toFixed(2)}%`;
            seg.title = `${t(`bucket.${id}`)}: ${fmtNum(b.tokens)} ${t('common.tokensShort')} (${b.percent}%)`;
            barWrap.append(seg);
        }
        sec.append(barWrap);

        // Clean wrapping legend
        const legend = el('div', 'scl-legend');
        for (const id of BUCKET_IDS) {
            const b = snapshot.buckets[id];
            const item = el('span', `scl-legend-item${b.tokens === 0 ? ' is-zero' : ''}`);
            item.append(
                el('span', `scl-dot scl-dot-${id}`),
                el('span', 'scl-legend-name', t(`bucket.${id}`)),
                el('span', 'scl-legend-val', `${fmtNum(b.tokens)} (${b.percent}%)`),
            );
            legend.append(item);
        }
        sec.append(legend);

        if (snapshot.dropped?.truncatedByBudget && snapshot.dropped?.droppedCount > 0) {
            const dropNotice = el(
                'div',
                'scl-inline-note is-warn',
                t('overview.droppedFloors', {
                    count: snapshot.dropped.droppedCount,
                    range: snapshot.dropped.rangeLabel,
                }),
            );
            sec.append(dropNotice);
        }
        if (snapshot.source === 'fallback') {
            sec.append(el('div', 'scl-inline-note', t('overview.nonChatApiNote')));
        }

        return sec;
    }

    function renderCacheStrip(cacheDiag) {
        const strip = el('section', 'scl-section scl-cache-strip');
        const info = buildCacheDiagnosisMessage(cacheDiag);

        const headRow = el('div', 'scl-cache-head');
        headRow.append(
            el('span', `scl-status-dot is-${info.dot}`),
            el('span', 'scl-cache-title', t('cache.title')),
        );
        if (cacheDiag?.isPreview && (cacheDiag.status === 'healthy' || cacheDiag.status === 'warn')) {
            headRow.append(el('span', 'scl-mini-tag', t('cache.previewTag')));
        }
        strip.append(headRow);
        strip.append(el('div', 'scl-cache-headline', info.headline));
        if (info.detail) {
            strip.append(el('p', 'scl-cache-detail', info.detail));
        }
        return strip;
    }

    function renderDietTab(snapshot, sessionChanges) {
        const wrap = el('div', 'scl-tab-pane scl-diet-pane');

        const filterRow = el('div', 'scl-filter-row');
        const filterGroup = el('div', 'scl-filter-pills');
        for (const id of ['all', 'preset', 'worldInfo', 'chatHistory', 'personaExt']) {
            const btn = el('button', `scl-pill${dietFilter === id ? ' is-active' : ''}`, t(`filter.${id}`));
            btn.type = 'button';
            btn.dataset.dietFilter = id;
            btn.addEventListener('click', () => {
                dietFilter = id;
                render();
            });
            filterGroup.append(btn);
        }
        filterRow.append(filterGroup);

        if (sessionChanges.size > 0) {
            const undoAllBtn = el('button', 'scl-btn scl-btn-ghost scl-undo-all-btn', t('diet.undoAll', { count: sessionChanges.size }));
            undoAllBtn.type = 'button';
            undoAllBtn.addEventListener('click', async () => {
                const count = await bridge.restoreAllSessionChanges();
                setNotice('diet.undoAllDone', { count }, 'ok');
                render();
            });
            filterRow.append(undoAllBtn);
        }
        wrap.append(filterRow);

        const allItems = buildHeavyweightItems(snapshot, sessionChanges, dietFilter);
        if (!allItems.length) {
            wrap.append(el('div', 'scl-empty-list', t('diet.empty')));
            return wrap;
        }

        const DIET_PAGE_SIZE = 30;
        const showAllDiet = allItems.length <= DIET_PAGE_SIZE || expandedDietFilters.has(dietFilter);
        const items = showAllDiet ? allItems : allItems.slice(0, DIET_PAGE_SIZE);

        const listEl = el('div', 'scl-item-list');
        for (const item of items) {
            const row = el('div', `scl-item-row${item.sessionState ? ' is-trimmed' : ''}`);
            row.dataset.itemKey = item.key;

            const left = el('div', 'scl-item-main');
            const titleLine = el('div', 'scl-item-title-line');
            const displayName = item.nameKey ? t(item.nameKey, item.nameParams || {}) : item.name;
            titleLine.append(
                el('span', `scl-dot scl-dot-${item.category}`),
                el('span', 'scl-item-name', displayName),
            );
            left.append(titleLine);

            const metaLine = el('div', 'scl-item-meta');
            metaLine.append(el('span', 'scl-item-tok', `${fmtNum(item.tokens)} ${t('common.tokensShort')}${item.percent > 0 ? ` · ${item.percent}%` : ''}`));

            if (item.category === 'preset') {
                metaLine.append(el('span', 'scl-mini-tag', t('filter.preset')));
                if (item.isDepthPos && item.depth != null) {
                    metaLine.append(el('span', 'scl-mini-tag', t('diet.badgeWorldPosDepth', { depth: item.depth })));
                }
            } else if (item.category === 'worldInfo') {
                if (item.world) metaLine.append(el('span', 'scl-mini-tag', item.world));
                metaLine.append(
                    el(
                        'span',
                        `scl-mini-tag ${item.constant ? 'is-blue' : 'is-green'}`,
                        item.constant ? t('diet.badgeConstant') : t('diet.badgeKeyword'),
                    ),
                );
                metaLine.append(
                    el(
                        'span',
                        'scl-mini-tag',
                        item.isDepthPos ? t('diet.badgeWorldPosDepth', { depth: item.depth }) : t('diet.badgeWorldPosTop'),
                    ),
                );
                if (item.needsKeywordsFirst && !item.sessionState) {
                    metaLine.append(el('span', 'scl-mini-tag is-muted', t('diet.noKeywordsHint')));
                }
            } else if (item.category === 'chatHistory') {
                metaLine.append(el('span', 'scl-mini-tag', t('diet.badgeFloor', { id: item.floorId })));
                metaLine.append(el('span', 'scl-mini-tag', item.speaker || (item.isUser ? t('diet.badgeUser') : t('diet.badgeAssistant'))));
            } else if (item.category === 'personaExt') {
                metaLine.append(el('span', 'scl-mini-tag', t('filter.personaExt')));
                if (item.isDepthPos && item.depth != null) {
                    metaLine.append(el('span', 'scl-mini-tag', t('diet.badgeWorldPosDepth', { depth: item.depth })));
                } else if (item.positionType === 'in_prompt') {
                    metaLine.append(el('span', 'scl-mini-tag', t('diet.badgeInPromptPos')));
                }
            }

            if (item.sessionState === 'disabled') {
                metaLine.append(el('span', 'scl-mini-tag is-warn', t('diet.badgeTrimmed')));
            } else if (item.sessionState === 'converted_green') {
                metaLine.append(el('span', 'scl-mini-tag is-ok', t('diet.badgeConverted')));
            }
            left.append(metaLine);

            if (item.category === 'personaExt') {
                const hintText = item.hintKey ? t(item.hintKey, item.hintParams || {}) : (item.sourceHint || '');
                if (hintText) {
                    left.append(el('div', 'scl-item-hint', hintText));
                }
                if (item.preview) {
                    left.append(el('div', 'scl-item-preview', item.preview));
                }
            }

            const actions = el('div', 'scl-item-actions');

            if (item.sessionState) {
                const restoreBtn = el('button', 'scl-btn scl-btn-accent scl-act-restore', t('diet.actionRestore'));
                restoreBtn.type = 'button';
                restoreBtn.addEventListener('click', async () => {
                    const res = await bridge.restoreSessionItem(item.key);
                    if (res.ok) {
                        const msgKey = item.category === 'preset' ? 'diet.savedPresetRestored' : 'diet.savedWorldRestored';
                        setNotice(msgKey, { name: item.name }, 'ok');
                    } else {
                        setNotice('diet.actionFailed', { reason: res.reason || t('common.unknown') }, 'warn');
                    }
                    render();
                });
                actions.append(restoreBtn);
            } else {
                if (item.category === 'preset' && item.canDisable) {
                    const disBtn = el('button', 'scl-btn scl-btn-subtle scl-act-disable', t('diet.actionDisable'));
                    disBtn.type = 'button';
                    disBtn.addEventListener('click', async () => {
                        const res = await bridge.setPresetPromptEnabled(item.identifier, false, item);
                        if (res.ok) setNotice('diet.savedPresetDisabled', { name: item.name }, 'ok');
                        else setNotice('diet.actionFailed', { reason: res.reason || t('common.unknown') }, 'warn');
                        render();
                    });
                    actions.append(disBtn);
                }

                if (item.category === 'worldInfo') {
                    if (item.canConvertToGreen) {
                        const greenBtn = el('button', 'scl-btn scl-btn-accent scl-act-green', t('diet.actionToGreen'));
                        greenBtn.type = 'button';
                        greenBtn.title = t('diet.actionToGreenTitle');
                        greenBtn.addEventListener('click', async () => {
                            const res = await bridge.setWorldInfoEntryState(item.world, item.uid, { constant: false }, item);
                            if (res.ok) setNotice('diet.savedWorldGreen', { name: item.name }, 'ok');
                            else setNotice('diet.actionFailed', { reason: res.reason || t('common.unknown') }, 'warn');
                            render();
                        });
                        actions.append(greenBtn);
                    }
                    if (item.canDisable) {
                        const disBtn = el('button', 'scl-btn scl-btn-subtle scl-act-disable', t('diet.actionDisable'));
                        disBtn.type = 'button';
                        disBtn.addEventListener('click', async () => {
                            const res = await bridge.setWorldInfoEntryState(item.world, item.uid, { disable: true }, item);
                            if (res.ok) setNotice('diet.savedWorldDisabled', { name: item.name }, 'ok');
                            else setNotice('diet.actionFailed', { reason: res.reason || t('common.unknown') }, 'warn');
                            render();
                        });
                        actions.append(disBtn);
                    }
                    if (item.canEdit) {
                        const editBtn = el('button', 'scl-btn scl-btn-ghost scl-act-edit', t('diet.actionEdit'));
                        editBtn.type = 'button';
                        if (item.needsKeywordsFirst) editBtn.title = t('diet.actionNeedKeywordsTitle');
                        editBtn.addEventListener('click', async () => {
                            close();
                            const ok = await bridge.openWorldInfoEditor(item.world);
                            if (ok) setNotice('diet.openedEditor', { world: item.world }, 'ok');
                        });
                        actions.append(editBtn);
                    }
                }

                if (item.category === 'chatHistory' && item.canJump) {
                    const jumpBtn = el('button', 'scl-btn scl-btn-ghost scl-act-jump', t('diet.actionJump'));
                    jumpBtn.type = 'button';
                    jumpBtn.addEventListener('click', async () => {
                        close();
                        const ok = await bridge.jumpToChatFloor(item.floorId);
                        if (ok) setNotice('diet.jumpedToFloor', { id: item.floorId }, 'ok');
                        else setNotice('diet.jumpFailed', { id: item.floorId }, 'warn');
                    });
                    actions.append(jumpBtn);
                }
            }

            row.append(left, actions);
            listEl.append(row);
        }

        wrap.append(listEl);
        if (allItems.length > DIET_PAGE_SIZE) {
            const moreRow = el('div', 'scl-show-more-row');
            const moreBtn = el(
                'button',
                'scl-btn scl-btn-subtle scl-show-more-btn',
                showAllDiet
                    ? t('diet.showLess', { limit: DIET_PAGE_SIZE })
                    : t('diet.showMore', { remaining: allItems.length - DIET_PAGE_SIZE, total: allItems.length }),
            );
            moreBtn.type = 'button';
            moreBtn.addEventListener('click', () => {
                if (showAllDiet) expandedDietFilters.delete(dietFilter);
                else expandedDietFilters.add(dietFilter);
                render();
            });
            moreRow.append(moreBtn);
            wrap.append(moreRow);
        }
        return wrap;
    }

    function renderBreakdownTab(snapshot, cacheDiag) {
        const wrap = el('div', 'scl-tab-pane scl-breakdown-pane');
        if (!snapshot) {
            wrap.append(el('div', 'scl-empty-list', t('common.empty')));
            return wrap;
        }

        const groupsWrap = el('div', 'scl-breakdown-groups');
        for (const id of BUCKET_IDS) {
            const b = snapshot.buckets[id];
            const det = el('details', 'scl-group-details');
            if (b.tokens > 0 && (id === 'preset' || id === 'worldInfo' || id === 'character' || (id === 'personaExt' && b.tokens >= 500))) {
                det.open = true;
            }
            const summary = el('summary', 'scl-group-summary');
            summary.append(
                el('span', `scl-dot scl-dot-${id}`),
                el(
                    'span',
                    'scl-group-title',
                    t('breakdown.groupHeader', {
                        label: t(`bucket.${id}`),
                        tokens: fmtNum(b.tokens),
                        percent: b.percent,
                    }),
                ),
            );
            det.append(summary);

            const body = el('div', 'scl-group-body');
            if (id === 'worldInfo' && snapshot.worldEntries.length > 0) {
                const byBook = new Map();
                for (const wi of snapshot.worldEntries) {
                    const bookName = wi.world || t('common.unknown');
                    if (!byBook.has(bookName)) byBook.set(bookName, { book: bookName, tokens: 0, entries: [] });
                    const g = byBook.get(bookName);
                    g.tokens += wi.tokens || 0;
                    g.entries.push(wi);
                }
                const bookGroups = [...byBook.values()].sort((a, c) => c.tokens - a.tokens);
                const showBookHeads = bookGroups.length >= 2 || (bookGroups.length === 1 && Boolean(bookGroups[0].book));
                for (const g of bookGroups) {
                    if (showBookHeads) {
                        const head = el('div', 'scl-sub-row scl-sub-book-head');
                        head.append(
                            el('span', 'scl-sub-name', `${g.book} · ${t('breakdown.bookGroupMeta', { count: g.entries.length })}`),
                            el('span', 'scl-sub-val', `${fmtNum(g.tokens)} ${t('common.tokensShort')}`),
                        );
                        body.append(head);
                    }
                    for (const wi of g.entries) {
                        const line = el('div', `scl-sub-row${showBookHeads ? ' scl-sub-indent' : ''}`);
                        const posTag = wi.isDepthPos ? t('diet.badgeWorldPosDepth', { depth: wi.depth }) : t('diet.badgeWorldPosTop');
                        const nameSpan = el('span', 'scl-sub-name', `${wi.name} · ${posTag}`);
                        const valSpan = el('span', 'scl-sub-val', `${fmtNum(wi.tokens)} ${t('common.tokensShort')}`);
                        line.append(nameSpan, valSpan);
                        body.append(line);
                    }
                }
            } else if (id === 'chatHistory') {
                const line = el('div', 'scl-sub-row');
                line.append(
                    el(
                        'span',
                        'scl-sub-name',
                        t('breakdown.floorSummary', {
                            included: snapshot.dropped?.includedCount ?? snapshot.chatHistoryFloors.length,
                            total: snapshot.dropped?.totalSendable ?? snapshot.chatHistoryFloors.length,
                        }),
                    ),
                    el('span', 'scl-sub-val', `${fmtNum(b.tokens)} ${t('common.tokensShort')}`),
                );
                body.append(line);

                const floors = Array.isArray(snapshot.chatHistoryFloors)
                    ? [...snapshot.chatHistoryFloors].sort((a, c) => c.floorId - a.floorId)
                    : [];
                if (floors.length > 0 && snapshot.chatHistoryStats) {
                    const st = snapshot.chatHistoryStats;
                    const splitRow = el('div', 'scl-sub-split');
                    splitRow.textContent = t('breakdown.floorSpeakerSplit', {
                        charCount: st.charCount,
                        charTokens: fmtNum(st.charTokens),
                        userCount: st.userCount,
                        userTokens: fmtNum(st.userTokens),
                    });
                    body.append(splitRow);
                }
                if (b.tokens > 0) {
                    body.append(el('div', 'scl-sub-hint', t('breakdown.floorAdjustHint')));
                }

                const FLOOR_PAGE = 20;
                const showAllFloors = floors.length <= FLOOR_PAGE || breakdownFloorsExpanded;
                const visibleFloors = showAllFloors ? floors : floors.slice(0, FLOOR_PAGE);
                for (const fl of visibleFloors) {
                    const fRow = el('div', 'scl-sub-row scl-sub-floor-row');
                    const fLabel = `#${fl.floorId} · ${fl.speaker}${fl.snippet ? ` · ${fl.snippet}` : ''}`;
                    fRow.append(
                        el('span', 'scl-sub-name', fLabel),
                        el('span', 'scl-sub-val', `${fmtNum(fl.tokens)} ${t('common.tokensShort')}`),
                    );
                    body.append(fRow);
                }
                if (floors.length > FLOOR_PAGE) {
                    const toggleFloorsBtn = el(
                        'button',
                        'scl-btn scl-btn-ghost scl-show-more-btn',
                        showAllFloors
                            ? t('breakdown.showLessFloors', { limit: FLOOR_PAGE })
                            : t('breakdown.showMoreFloors', { remaining: floors.length - FLOOR_PAGE, total: floors.length }),
                    );
                    toggleFloorsBtn.type = 'button';
                    toggleFloorsBtn.addEventListener('click', () => {
                        breakdownFloorsExpanded = !breakdownFloorsExpanded;
                        render();
                    });
                    const fWrap = el('div', 'scl-show-more-row');
                    fWrap.append(toggleFloorsBtn);
                    body.append(fWrap);
                }
            } else if (b.items.length > 0) {
                for (const seg of [...b.items].sort((a, c) => c.tokens - a.tokens)) {
                    const baseLabel = resolveSegmentLabel(seg);
                    const tags = [];
                    if (seg.marker) tags.push(t('diet.badgeMarker'));
                    if (seg.isDepthPos && seg.depth != null) tags.push(t('diet.badgeWorldPosDepth', { depth: seg.depth }));
                    else if (seg.positionType === 'in_prompt' && seg.extension) tags.push(t('diet.badgeInPromptPos'));
                    const label = tags.length > 0 ? `${baseLabel} · ${tags.join(' · ')}` : baseLabel;
                    const hint = resolveSegmentHint(seg);
                    const preview = seg.preview || '';

                    if (hint || preview) {
                        const stacked = el('div', 'scl-sub-row scl-sub-stacked');
                        const top = el('div', 'scl-sub-top');
                        top.append(
                            el('span', 'scl-sub-name', label),
                            el('span', 'scl-sub-val', `${fmtNum(seg.tokens)} ${t('common.tokensShort')}`),
                        );
                        stacked.append(top);
                        if (hint) stacked.append(el('div', 'scl-sub-meta', hint));
                        if (preview) stacked.append(el('div', 'scl-sub-preview', preview));
                        body.append(stacked);
                    } else {
                        const line = el('div', 'scl-sub-row');
                        line.append(
                            el('span', 'scl-sub-name', label),
                            el('span', 'scl-sub-val', `${fmtNum(seg.tokens)} ${t('common.tokensShort')}`),
                        );
                        body.append(line);
                    }
                }
            } else {
                body.append(el('div', 'scl-sub-empty', t('breakdown.emptyGroup')));
            }
            det.append(body);
            groupsWrap.append(det);
        }
        wrap.append(groupsWrap);

        const footRow = el('div', 'scl-breakdown-footer');
        const copyBtn = el('button', 'scl-btn scl-btn-subtle scl-copy-summary-btn');
        copyBtn.type = 'button';
        copyBtn.title = t('breakdown.copySummaryTitle');
        copyBtn.append(createIcon('copy', 14), el('span', '', t('breakdown.copySummary')));
        copyBtn.addEventListener('click', () => handleCopySummary(snapshot, cacheDiag));
        footRow.append(copyBtn);
        wrap.append(footRow);

        return wrap;
    }

    function render() {
        if (!dialogEl) return;
        const { current, previous, hasChat, sessionChanges } = bridge.getCurrentViewState();
        const cacheDiag = analyzePrefixCache(previous, current);

        const bodyPrevScroll = dialogEl.querySelector('.scl-dialog-body')?.scrollTop || 0;
        dialogEl.replaceChildren();

        // Header
        const header = el('header', 'scl-dialog-header');
        const titleWrap = el('div', 'scl-title-wrap');
        titleWrap.append(
            createIcon('lens', 17, 'scl-title-icon'),
            el('h2', 'scl-dialog-title', t('brand.name')),
        );

        const headerTools = el('div', 'scl-header-tools');
        const langPref = getLangPref?.() || 'auto';
        const langToggle = el('button', 'scl-lang-chip', getActiveLang() === 'zh' ? 'EN' : '中文');
        langToggle.type = 'button';
        langToggle.title = t('lang.label');
        langToggle.addEventListener('click', () => {
            const nextLang = getActiveLang() === 'zh' ? 'en' : 'zh';
            setLangPref?.(nextLang === langPref ? 'auto' : nextLang);
            render();
        });

        const closeBtn = el('button', 'scl-icon-btn scl-close-btn');
        closeBtn.type = 'button';
        closeBtn.title = t('common.close');
        closeBtn.setAttribute('aria-label', t('common.close'));
        closeBtn.append(createIcon('close', 16));
        closeBtn.addEventListener('click', close);

        headerTools.append(langToggle, closeBtn);
        header.append(titleWrap, headerTools);

        // Scrollable Body
        const body = el('div', 'scl-dialog-body');
        body.append(renderOverviewSection(current, hasChat));
        body.append(renderCacheStrip(cacheDiag));

        if (statusNotice) {
            body.append(el('div', `scl-notice-bar is-${statusNotice.tone}`, t(statusNotice.key, statusNotice.params)));
        }

        if (current) {
            const tabBar = el('nav', 'scl-tabs');
            tabBar.setAttribute('role', 'tablist');
            for (const id of ['breakdown', 'diet']) {
                const tabBtn = el('button', `scl-tab${activeTab === id ? ' is-active' : ''}`, t(`tab.${id}`));
                tabBtn.type = 'button';
                tabBtn.setAttribute('role', 'tab');
                tabBtn.setAttribute('aria-selected', String(activeTab === id));
                tabBtn.dataset.sclTab = id;
                tabBtn.addEventListener('click', () => {
                    activeTab = id;
                    render();
                });
                tabBar.append(tabBtn);
            }
            body.append(tabBar);
            body.append(
                activeTab === 'breakdown'
                    ? renderBreakdownTab(current, cacheDiag)
                    : renderDietTab(current, sessionChanges),
            );
        }

        dialogEl.append(header, body);
        if (bodyPrevScroll > 0) {
            body.scrollTop = bodyPrevScroll;
        }
    }

    function ensureDialog() {
        if (dialogEl && dialogEl.isConnected) return dialogEl;
        dialogEl = el('dialog', 'scl-dialog');
        dialogEl.id = 'scl-context-lens-dialog';
        dialogEl.addEventListener('click', evt => {
            if (evt.target === dialogEl) close();
        });
        dialogEl.addEventListener('cancel', () => {
            statusNotice = null;
        });
        document.body.appendChild(dialogEl);
        if (!unsubBridge) {
            unsubBridge = bridge.onUpdate(() => {
                if (dialogEl?.open) render();
            });
        }
        return dialogEl;
    }

    function open({ autoScan = false } = {}) {
        const dlg = ensureDialog();
        statusNotice = null;
        expandedDietFilters.clear();
        breakdownFloorsExpanded = false;
        render();
        if (!dlg.open) {
            if (typeof dlg.showModal === 'function') dlg.showModal();
            else dlg.setAttribute('open', '');
        }
        if (autoScan) {
            handlePreflightClick();
        }
    }

    function destroy() {
        if (unsubBridge) {
            unsubBridge();
            unsubBridge = null;
        }
        if (dialogEl) {
            try { if (dialogEl.open) dialogEl.close(); } catch { /* ignore */ }
            dialogEl.remove();
            dialogEl = null;
        }
    }

    return {
        open,
        close,
        render,
        destroy,
        runPreflight: handlePreflightClick,
        isOpen: () => Boolean(dialogEl?.open),
    };
}
