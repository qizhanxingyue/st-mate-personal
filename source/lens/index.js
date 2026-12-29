/* Context Lens — Token & Cache X-Ray (st-context-lens)
 * Zero-overhead standalone SillyTavern extension with native EN/ZH bilingual UI.
 */
import { createHostBridge } from './host-bridge.js';
import { createLensDialog } from './ui.js';
import { createIcon } from './icons.js';
import { normalizeLanguagePref, syncActiveLang, t } from './i18n.js';

export const LENS_VERSION = '1.0.4';
export const LENS_MODULE_KEY = 'st_mate_personal_lens';
export const LENS_REPO_URL = 'https://github.com/ayan-atelier/st-context-lens';

const CONTROL_KEY = Symbol.for('yantai.control.registry.v1');
const appRoot = new URL('../../../../../../', import.meta.url);
const getContext = () => globalThis.SillyTavern?.getContext?.() || null;

// 私人版样式随主样式打包，无需第二次改写外部扩展的样式地址。
let bridge = null;
let dialogCtrl = null;
let enabledRuntime = false;
let controlModule = null;
let slashRegistered = false;
let appReadyHandler = null;

function readSettings() {
    const c = getContext();
    if (!c) return { language: 'auto', enabled: true };
    if (!c.extensionSettings || typeof c.extensionSettings !== 'object') {
        c.extensionSettings = {};
    }
    if (!c.extensionSettings[LENS_MODULE_KEY] || typeof c.extensionSettings[LENS_MODULE_KEY] !== 'object') {
        c.extensionSettings[LENS_MODULE_KEY] = {};
    }
    const s = c.extensionSettings[LENS_MODULE_KEY];
    s.language = normalizeLanguagePref(s.language);
    if (typeof s.enabled !== 'boolean') s.enabled = true;
    return s;
}

function saveSettings() {
    try { getContext()?.saveSettingsDebounced?.(); } catch { /* ignore */ }
}

function setLanguagePref(nextPref) {
    const s = readSettings();
    s.language = normalizeLanguagePref(nextPref);
    syncActiveLang(s.language);
    saveSettings();
    refreshHostEntries();
}

function notifyToast(message, tone = 'info') {
    if (!message || !globalThis.toastr) return;
    if (tone === 'ok') globalThis.toastr.success(message, t('brand.name'));
    else if (tone === 'warn') globalThis.toastr.warning(message, t('brand.name'));
    else globalThis.toastr.info(message, t('brand.name'));
}

function mountWandMenuEntry() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return;
    let item = document.getElementById('scl-wand-entry');
    if (!item) {
        item = document.createElement('div');
        item.id = 'scl-wand-entry';
        item.className = 'list-group-item flex-container flexGap5 interactable';
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.addEventListener('click', () => {
            dialogCtrl?.open();
        });
        item.addEventListener('keydown', evt => {
            if (evt.key === 'Enter' || evt.key === ' ') {
                evt.preventDefault();
                dialogCtrl?.open();
            }
        });
        menu.appendChild(item);
    }
    item.title = t('brand.wandTitle');
    item.replaceChildren(createIcon('lens', 15, 'scl-wand-icon'), document.createTextNode(t('brand.wandLabel')));
}

function mountExtensionsDrawer() {
    const container = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (!container) return;

    let wrapper = document.getElementById('scl-extension-settings');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.id = 'scl-extension-settings';
        wrapper.className = 'inline-drawer';

        const header = document.createElement('div');
        header.className = 'inline-drawer-toggle inline-drawer-header';
        const title = document.createElement('b');
        title.className = 'scl-drawer-heading';
        const icon = document.createElement('div');
        icon.className = 'inline-drawer-icon fa-solid fa-circle-chevron-down down';
        header.append(title, icon);

        const content = document.createElement('div');
        content.className = 'inline-drawer-content';
        wrapper.append(header, content);
        container.appendChild(wrapper);
    }

    const heading = wrapper.querySelector('.scl-drawer-heading');
    if (heading) heading.textContent = t('brand.fullTitle');

    const content = wrapper.querySelector('.inline-drawer-content');
    if (!content) return;
    content.replaceChildren();

    const panel = document.createElement('div');
    panel.className = 'scl-drawer-panel';

    const status = document.createElement('div');
    status.className = 'scl-drawer-status';
    const gh = document.createElement('a');
    gh.className = 'scl-github-link';
    gh.href = LENS_REPO_URL;
    gh.target = '_blank';
    gh.rel = 'noopener noreferrer';
    gh.textContent = t('drawer.githubLink', { version: LENS_VERSION });
    status.append(document.createTextNode(`${t('drawer.status', { version: LENS_VERSION })} · `), gh);

    const actions = document.createElement('div');
    actions.className = 'scl-drawer-actions';
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'scl-btn scl-btn-accent';
    openBtn.textContent = t('drawer.openBtn');
    openBtn.addEventListener('click', () => dialogCtrl?.open());

    const preBtn = document.createElement('button');
    preBtn.type = 'button';
    preBtn.className = 'scl-btn scl-btn-subtle';
    preBtn.textContent = t('drawer.preflightBtn');
    preBtn.addEventListener('click', () => dialogCtrl?.open({ autoScan: true }));
    actions.append(openBtn, preBtn);

    const langRow = document.createElement('div');
    langRow.className = 'scl-drawer-lang-row';
    const langLabel = document.createElement('span');
    langLabel.textContent = t('lang.label');
    const langGroup = document.createElement('div');
    langGroup.className = 'scl-filter-pills';
    const curPref = readSettings().language;
    for (const [pref, key] of [['auto', 'lang.auto'], ['zh', 'lang.zh'], ['en', 'lang.en']]) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `scl-pill${curPref === pref ? ' is-active' : ''}`;
        pill.dataset.sclLangPref = pref;
        pill.textContent = t(key);
        pill.addEventListener('click', () => setLanguagePref(pref));
        langGroup.append(pill);
    }
    langRow.append(langLabel, langGroup);

    const note = document.createElement('p');
    note.className = 'scl-drawer-note';
    note.textContent = t('drawer.note');

    panel.append(status, actions, langRow, note);
    content.appendChild(panel);
}

function registerSlashCommand() {
    if (slashRegistered) return;
    const c = getContext();
    const parser = c?.SlashCommandParser;
    const SlashCommand = c?.SlashCommand;
    if (parser?.commands?.clens) return;
    if (!parser || typeof parser.addCommandObject !== 'function' || !SlashCommand?.fromProps) return;
    try {
        parser.addCommandObject(
            SlashCommand.fromProps({
                name: 'clens',
                aliases: ['contextlens'],
                helpString: t('brand.slashHelp'),
                callback: (_args, value) => {
                    const autoScan = String(value || '').trim().toLowerCase() === 'scan';
                    dialogCtrl?.open({ autoScan });
                    return '';
                },
            }),
        );
        slashRegistered = true;
    } catch { /* ignore if slash command API differs */ }
}

function emitControlUpdated(detail = null) {
    try {
        if (typeof globalThis.CustomEvent === 'function') {
            globalThis.dispatchEvent?.(new globalThis.CustomEvent('yantai:control:updated', detail ? { detail } : undefined));
        } else {
            globalThis.dispatchEvent?.({ type: 'yantai:control:updated', detail });
        }
    } catch { /* ignore */ }
}

function registerControlRegistry() {
    const registry = globalThis[CONTROL_KEY] || (globalThis[CONTROL_KEY] = { version: 1, modules: new Map() });
    if (!(registry.modules instanceof Map)) registry.modules = new Map();
    if (!controlModule) {
        controlModule = {
            id: 'st-context-lens',
            personal: true,
            label: t('brand.name'),
            version: LENS_VERSION,
            schemaVersion: 1,
            namespace: LENS_MODULE_KEY,
            open: opts => {
                if (!enabledRuntime) setEnabled(true, { source: 'user' });
                dialogCtrl?.open(opts);
            },
            setEnabled: next => setEnabled(next, { source: 'companion' }),
            runPreflight: () => bridge?.runPreflightCheck?.(),
            inspect: () => ({
                installed: true,
                enabled: enabledRuntime,
                health: 'ok',
            }),
        };
    } else {
        controlModule.label = t('brand.name');
        controlModule.version = LENS_VERSION;
    }
    registry.modules.set(controlModule.id, controlModule);
    emitControlUpdated();
}

function unregisterControlRegistry() {
    const registry = globalThis[CONTROL_KEY];
    if (registry?.modules instanceof Map && registry.modules.get('st-context-lens') === controlModule) {
        registry.modules.delete('st-context-lens');
    }
    controlModule = null;
    emitControlUpdated();
}

function refreshHostEntries() {
    if (!enabledRuntime) return;
    mountWandMenuEntry();
    mountExtensionsDrawer();
    if (dialogCtrl?.isOpen()) dialogCtrl.render();
}

function startRuntime() {
    if (enabledRuntime) return;
    enabledRuntime = true;
    const s = readSettings();
    syncActiveLang(s.language);

    bridge = createHostBridge({ appRoot, getContext });
    bridge.attachHostEvents();
    dialogCtrl = createLensDialog({
        bridge,
        getLangPref: () => readSettings().language,
        setLangPref: setLanguagePref,
        onNotice: (msg, tone) => notifyToast(msg, tone),
    });

    const mountAll = () => {
        if (!enabledRuntime) return;
        mountWandMenuEntry();
        mountExtensionsDrawer();
        registerSlashCommand();
        registerControlRegistry();
    };

    if (typeof document !== 'undefined' && document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountAll, { once: true });
    } else {
        mountAll();
    }

    // Also hook APP_READY in case #extensionsMenu mounts later
    const c = getContext();
    const types = c?.eventTypes || c?.event_types;
    if (types?.APP_READY && typeof c?.eventSource?.on === 'function') {
        appReadyHandler = mountAll;
        c.eventSource.on(types.APP_READY, appReadyHandler);
    }
}

function stopRuntime() {
    enabledRuntime = false;
    const c = getContext();
    const types = c?.eventTypes || c?.event_types;
    if (appReadyHandler && types?.APP_READY && c?.eventSource) {
        try {
            if (typeof c.eventSource.removeListener === 'function') c.eventSource.removeListener(types.APP_READY, appReadyHandler);
            else if (typeof c.eventSource.off === 'function') c.eventSource.off(types.APP_READY, appReadyHandler);
        } catch { /* ignore */ }
        appReadyHandler = null;
    }
    dialogCtrl?.destroy();
    dialogCtrl = null;
    bridge?.detachHostEvents();
    bridge = null;
    if (typeof document !== 'undefined') {
        document.getElementById('scl-wand-entry')?.remove();
        document.getElementById('scl-extension-settings')?.remove();
    }
}

export function setEnabled(next, { source = 'api' } = {}) {
    const target = Boolean(next);
    const s = readSettings();
    s.enabled = target;
    saveSettings();
    if (target) {
        startRuntime();
    } else {
        stopRuntime();
    }
    registerControlRegistry();
    emitControlUpdated({
        id: 'st-context-lens',
        moduleKey: 'contextLens',
        enabled: target,
        source,
    });
    return target;
}

export function onEnable() {
    const s = readSettings();
    syncActiveLang(s.language);
    registerControlRegistry();
    if (s.enabled !== false) {
        startRuntime();
    }
}

export function onDisable() {
    stopRuntime();
    unregisterControlRegistry();
}

// Private version, 2026-12-29. The parent owns the lifecycle and checks for an external instance.
export function startPersonal() {
    if (globalThis[CONTROL_KEY]?.modules?.has('st-context-lens')) return;
    startRuntime();
}
