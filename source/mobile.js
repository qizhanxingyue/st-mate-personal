// 私人构建：性能数据仅保留数字与状态，不收集 URL、聊天、角色名或 API 配置。
const now = () => globalThis.performance?.now?.() ?? 0;
const evaluated = now();
const current = { evaluated, ready: null, host: null, lens: '尚未启用', last: null };
let turn = null;

export function recordStartup() {
  if (current.ready === null) current.ready = now();
}
export function recordHostReady() {
  if (current.host === null) current.host = now();
}
export function monitorTurn(subscribe, types) {
  subscribe(types.GENERATION_STARTED, (type, _options, dryRun) => {
    if (dryRun || type === 'quiet' || type === 'impersonate') return;
    turn = { started: now(), prepared: null, first: null, ended: null };
    current.last = turn;
  });
  subscribe(types.CHAT_COMPLETION_PROMPT_READY, data => {
    if (turn && !data?.dryRun && turn.prepared === null) turn.prepared = now() - turn.started;
  });
  subscribe(types.STREAM_TOKEN_RECEIVED, () => {
    if (turn && turn.first === null) turn.first = now() - turn.started;
  });
  const end = () => {
    if (turn) turn.ended = now() - turn.started;
    turn = null;
  };
  subscribe(types.GENERATION_ENDED, end);
  subscribe(types.GENERATION_STOPPED, end);
  subscribe(types.CHAT_CHANGED, () => { turn = null; current.last = null; });
}
export function readTimings() {
  const ms = n => (Number.isFinite(n) ? Math.round(n) + ' ms' : '—');
  const selected = globalThis[Symbol.for('yantai.control.registry.v1')]?.modules?.get('st-context-lens');
  const lens = selected ? (selected.inspect?.()?.enabled === false ? '已关闭' : selected.personal ? '内置 · 后台统计' : '外部 · 独立版') : current.lens;
  return [
    ['页面打开 → 主脚本开始执行', ms(current.evaluated)],
    ['页面打开 → 伴侣首次刷新', ms(current.ready)],
    ['页面打开 → 酒馆 APP_READY', ms(current.host)],
    ['Token 查看器', lens],
    ['生成开始 → 提示词就绪事件', ms(current.last?.prepared)],
    ['生成开始 → 首个流式事件', ms(current.last?.first)],
    ['生成开始 → 完成或停止', ms(current.last?.ended)],
  ];
}

// 暂缓非首屏工作；首个真实交互可提前触发，切换或关闭时可撤销。
export function afterPaint(task, wait = 250) {
  let idle = 0, cancelled = false;
  const run = () => { if (!cancelled) task(); };
  const timer = setTimeout(() => {
    if (globalThis.requestIdleCallback) idle = globalThis.requestIdleCallback(run, {timeout: 550});
    else run();
  }, wait);
  return () => {
    cancelled = true;
    clearTimeout(timer);
    if (idle) globalThis.cancelIdleCallback?.(idle);
  };
}

// 只在外部查看器未注册时提供个人版。外部查看器启用时永远不并行挂接。
export function createLocalLens({store, getContext, moduleBridge, isEnabled}) {
  let loaded = null, pending = null, cancel = null, seq = 0;
  // 宿主先加载独立查看器。已注册的查看器不由本地副本替换。
  const handle = () => moduleBridge.getRegisteredHandle('st-context-lens');
  const wanted = () => isEnabled() && store.get().shellEnabled && store.get().modules?.contextLens;
  function ensure() {
    if (!wanted() || !getContext()) return Promise.resolve(null);
    if (handle()) return Promise.resolve(handle());
    if (pending) return pending;
    const token = ++seq;
    current.lens = '加载中';
    pending = import('./lens/index.js').then(mod => {
      if (token !== seq || !wanted() || handle()) return handle();
      loaded = mod;
      mod.startPersonal();
      return handle();
    }).catch(() => { current.lens = '未加载，点开重试'; return null; })
      .finally(() => { if (token === seq) pending = null; });
    return pending;
  }
  function schedule(delay = 700) {
    if (!wanted() || handle() || cancel || pending) return;
    cancel = afterPaint(() => { cancel = null; void ensure(); }, delay);
  }
  function destroy() {
    seq++; cancel?.(); cancel = null; pending = null;
    if (loaded && handle()?.personal) loaded.onDisable();
    loaded = null; current.lens = '尚未启用'; turn = null;
  }
  return { schedule, ensure, destroy };
}

