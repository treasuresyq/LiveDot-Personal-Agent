'use strict';

(function () {
  var STORAGE_KEY = 'LiveDot_arch_intro_v2';
  var STYLE_ID = 'LiveDot-arch-modal-styles';
  var MODAL_ID = 'LiveDot-arch-backdrop';

  var NODE_NOTES = {
    // Architecture nodes
    'arch-surfaces': {
      badge: '多端连续性入口',
      title: 'Web / PWA / 零特权桌面壳 + 手机随时接管',
      body: '多端共用同一套对话优先前端，Electron 仅作零特权桌面壳；手机端将连接与服务端任务生命周期解耦，切网回前台自动同步快照，支持运行中 Steer/Queue 插话与单手审批。',
    },
    'arch-durable': {
      badge: '长周期任务引擎',
      title: 'Pi Durable 检查点引擎 + 单写者锁防重入',
      body: '将任务检查点按会话独立落盘 SQLite，等审批时释放内存实例、批复后原位唤醒；补齐请求摘要防篡改与跨进程单写者锁，确保强杀重启原位续跑且零重复外部写入。',
    },
    'arch-caps': {
      badge: '执行内核与能力装配',
      title: '统一 Runtime 抽象 + 六层优先级能力合并',
      body: '执行内核与能力发现彻底解耦，区分单模型与账号限流自动降级；按内置、宿主、项目、托管、工作区与插件六层固定优先级合并 Skill/MCP，基于全目录内容哈希生成生效清单只读挂载。',
    },
    'arch-group': {
      badge: '多 Dot 受控协同',
      title: '结构化群聊协议 + 预算上限与审批让槽',
      body: '群聊采用结构化协议分离用户正文与调度动作，严格限定异步委派的工具白名单与最大步数；任一成员等待审批时自动挂起让出发言槽，防止多 Agent 死循环失控。',
    },
    'arch-control': {
      badge: '持密钥控制面',
      title: '权限实时重算 + HMAC 凭据代理 + 审批状态机',
      body: '密钥与配额仅留在控制面，云端执行面零明文凭据；每次调用经 HMAC 签名代理并按实时角色重算生效权限，高危 MCP 与家居动作加密存参并绑定参数摘要过数据库审批状态机。',
    },
    'arch-exec': {
      badge: '无密钥执行面',
      title: 'Host / Docker / Cloud DO 三轨按风险隔离执行',
      body: '日常低延迟走 Host，高隔离任务进只读挂载容器，离线常开任务交云端 VPS / Cloudflare DO 推进；彻底消除“笔记本合盖即失联”与云端 Prompt 注入泄密风险。',
    },
    'arch-device': {
      badge: '端侧受控桥接',
      title: '免公网入站端口的个人设备出站长轮询节点',
      body: '个人电脑以出站长轮询安全接入云端，不暴露任何公网端口；文件读取采用白名单与单次时效授权，设备离线自动进入 waiting_for_device 挂起等待，绝不静默漂移。',
    },
    'arch-automation': {
      badge: '受控自动化与家居',
      title: '单资源屏幕租约（桌面/浏览器）+ 统一智能家居',
      body: '桌面操机强绑定应用白名单与窗口快照，通过单资源屏幕租约分离看屏与控屏，人类接管即原子暂停并废止旧指令，实时截图单轮用后即焚；智能家居统一走风险分级与审计。',
    },
    'arch-memory': {
      badge: '记忆治理与可观测评测',
      title: '工作区防污染记忆 v2 + 上下文预算 + 熔断追踪评测',
      body: '工作区记忆按类型与 CAS 版本管理，跨区复用精确绑定版本（修订即自动失效）；叠加启动上下文预算预警；OTel/Langfuse 采用字节限流与 3 秒熔断确保零阻塞，配合干净快照做分变量回归评测。',
    },
    // State machine nodes
    'fsm-ckpt': {
      badge: 'STATE · CHECKPOINTED',
      title: 'Checkpointed（单写者锁 + 请求摘要落盘）',
      body: '任务受理后立刻获取跨进程单写者锁并将请求摘要与初始检查点写入 SQLite，防并发写脏与重启篡改。',
    },
    'fsm-running': {
      badge: 'STATE · DURABLE RUNNING',
      title: 'Running（三轨流式推进 + SSE 完整校验）',
      body: '在 Host / Docker / Cloud DO 中按有效能力 Manifest 执行，实时记录检查点并校验流式结束完整性。',
    },
    'fsm-steer': {
      badge: 'CONTROL · STEER / QUEUE',
      title: 'Steered / Queued（运行中插话纠偏与有序排队）',
      body: '用户在桌面或手机运行中发送新指令时，按策略执行排队接续（Queue）或安全中断纠偏（Steer），防弱网连点重发。',
    },
    'fsm-approval': {
      badge: 'SUSPENDED · ZERO MEMORY',
      title: 'Awaiting Approval（参数摘要锁 · 释放内存待批复）',
      body: '触发高危 MCP、外发或高风险家居操作时加密存参并释放运行内存实例；手机端单手批复后校验摘要原位唤醒。',
    },
    'fsm-device': {
      badge: 'SUSPENDED · LEASE',
      title: 'Waiting Device / Screen Lease（离线挂起 · 人抢即停）',
      body: '依赖本机私有文件但设备离线时保持 waiting_for_device；桌面自动化遇人类接管鼠标/键盘立即原子暂停并废止过期动作。',
    },
    'fsm-recover': {
      badge: 'RECOVERY · REHYDRATE',
      title: 'Crash Recovery（强杀重启原位续跑）',
      body: '服务重启或容器中断后，按会话检查点与请求摘要重建运行上下文，已完成步骤不重放，确保零重复外部写入。',
    },
    'fsm-frozen': {
      badge: 'SAFETY · FROZEN',
      title: 'Ambiguous Failure Frozen（四级副作用分级冻结）',
      body: '当流式断连或超时发生在外部写入窗口、结果真伪无法证明时，直接冻结任务交由人工核对，严禁盲目自动重试。',
    },
    'fsm-done': {
      badge: 'TERMINAL · COMPLETED',
      title: 'Completed（审计归档与记忆/Trace 回流）',
      body: '任务完整收敛后落盘工作区记忆回执，异步限流上报 OTel/Langfuse Trace 并关联用户反馈用于对照回归。',
    },
  };

  var HIGHLIGHTS = [
    {
      tag: 'Durable 长周期引擎',
      title: '检查点按会话落盘 · 等审批零内存 · 强杀零重入',
      pain: '个人助手跨小时推进易因关页、等审批或进程退出丢进度，重启盲目续跑又会重复触发外部写入。',
      design: '基于 Pi Durable 按会话落盘 SQLite，等审批释放内存实例、批复原位唤醒；补齐请求摘要防篡改、跨进程单写者锁与运行中插话纠偏。',
      guard: '跨小时不丢进度 · 强杀重启零重复写入',
    },
    {
      tag: '零密钥控制面隔离',
      title: '控制面持密钥 / 云端执行面零密钥 + 参数摘要审批',
      pain: '云端执行面对 Prompt 注入泄密、角色降权后旧配置越权运行及高危工具参数被篡改风险。',
      design: '持密钥配额的控制面与无密钥执行面彻底分离，经 HMAC 回调代理并实时重算角色权限；高危调用加密存参绑定摘要由数据库状态机审批。',
      guard: '云端零明文凭据 · 降权立即生效',
    },
    {
      tag: '跨端连续与设备桥接',
      title: '电脑发起手机接管 + 出站设备节点 + 屏幕租约隔离',
      pain: '本机合盖失联、移动弱网断连重发；手机远程操机易出现误点、人机抢鼠标与截图泄密。',
      design: '云端常开托管 + 手机断连自动同步快照；本机以无入站端口出站长轮询接入；单资源屏幕租约确保人类接管即原子暂停，截图单轮用后即焚。',
      guard: '无公网端口暴露 · 人接管原子暂停',
    },
    {
      tag: '能力装配与防污染记忆',
      title: '六层能力内容哈希装配 + 版本绑定工作区记忆 v2',
      pain: '多源 Skill/MCP 同名覆盖导致误调；跨工作区复用个人记忆时一处误改会静默污染多业务上下文。',
      design: '按六层固定优先级合并能力并由内容哈希只读挂载；结构化记忆以 CAS 并发校验，跨区复用授权精确绑定版本（原条目修订旧授权自动失效）。',
      guard: '工具确定装配 · 杜绝跨区记忆污染',
    },
    {
      tag: '容错与非阻塞观测',
      title: '四级模糊失败冻结 + 3 秒熔断追踪与隔离对照评测',
      pain: '流式断连后盲目重试引发重复副作用；第三方 Trace 超时拖慢主链，编排改动缺客观对照基线。',
      design: 'SSE 结束校验叠加四级副作用恢复，不确定结果直接冻结人工核对；OTel/Langfuse 异步限流与 3s 熔断，用干净快照跑分变量回归对照。',
      guard: '追踪异常零阻塞 · 改动可复现验证',
    },
  ];

  var TECH_TAGS = [
    'Pi Agent Runtime',
    'Pi Durable (SQLite)',
    'Cloudflare Workers & DO',
    'Host / Docker 双轨隔离',
    '6-Layer Skill / MCP Manifest',
    'Workspace Memory v2 (CAS)',
    'Screen Lease Computer Use',
    'OTel + Langfuse (3s Fuse)',
  ];

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      ':root {',
      '  --am-bg: #ffffff;',
      '  --am-canvas: #f8f9fb;',
      '  --am-elev: #f0f2f5;',
      '  --am-text: #18181b;',
      '  --am-muted: #45515e;',
      '  --am-border: #e5e7eb;',
      '  --am-border-strong: #cbd5e1;',
      '  --am-primary-bg: #1456f0;',
      '  --am-primary-fg: #ffffff;',
      '  --am-brand: #1456f0;',
      '  --am-brand-soft: rgba(20, 86, 240, 0.08);',
      '  --am-brand-ring: rgba(20, 86, 240, 0.36);',
      '  --am-info: #6d28d9;',
      '  --am-info-soft: rgba(109, 40, 217, 0.09);',
      '  --am-ok: #15803d;',
      '  --am-ok-soft: rgba(22, 163, 74, 0.10);',
      '  --am-warn: #b45309;',
      '  --am-warn-soft: rgba(217, 119, 6, 0.12);',
      '  --am-err: #b91c1c;',
      '  --am-err-soft: rgba(220, 38, 38, 0.10);',
      '  --am-node-fill: #ffffff;',
      '  --am-plane-fill: #f8f9fb;',
      '  --am-line: #94a3b8;',
      '}',
      '[data-theme="dark"] {',
      '  --am-bg: #171a20;',
      '  --am-canvas: #111318;',
      '  --am-elev: #20242b;',
      '  --am-text: #ffffff;',
      '  --am-muted: #a8b0bd;',
      '  --am-border: #303641;',
      '  --am-border-strong: #464e5e;',
      '  --am-primary-bg: #8fb1ff;',
      '  --am-primary-fg: #111318;',
      '  --am-brand: #8fb1ff;',
      '  --am-brand-soft: rgba(143, 177, 255, 0.13);',
      '  --am-brand-ring: rgba(143, 177, 255, 0.45);',
      '  --am-info: #c4b5fd;',
      '  --am-info-soft: rgba(167, 139, 250, 0.16);',
      '  --am-ok: #4ade80;',
      '  --am-ok-soft: rgba(74, 222, 128, 0.14);',
      '  --am-warn: #facc15;',
      '  --am-warn-soft: rgba(250, 204, 21, 0.14);',
      '  --am-err: #f87171;',
      '  --am-err-soft: rgba(248, 113, 113, 0.15);',
      '  --am-node-fill: #1b2028;',
      '  --am-plane-fill: #14171d;',
      '  --am-line: #64748b;',
      '}',
      '.archm-backdrop {',
      '  position: fixed; inset: 0; z-index: 120;',
      '  background: rgba(10, 12, 18, 0.56);',
      '  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);',
      '  display: grid; place-items: center; padding: 18px;',
      '  animation: archmFadeIn 180ms ease-out;',
      '}',
      '@keyframes archmFadeIn { from { opacity: 0; } to { opacity: 1; } }',
      '.archm-dialog {',
      '  width: 100%; max-width: 960px; max-height: min(90dvh, 840px);',
      '  background: var(--am-bg); color: var(--am-text);',
      '  border: 1px solid var(--am-border); border-radius: 18px;',
      '  box-shadow: 0 24px 72px rgba(0, 0, 0, 0.28);',
      '  display: flex; flex-direction: column; overflow: hidden;',
      '  font-family: var(--font-sans, "DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif);',
      '}',
      '.archm-head {',
      '  padding: 18px 22px 14px; border-bottom: 1px solid var(--am-border);',
      '  display: flex; align-items: flex-start; justify-content: space-between; gap: 14px;',
      '  background: linear-gradient(180deg, var(--am-brand-soft) 0%, transparent 100%);',
      '  flex-shrink: 0;',
      '}',
      '.archm-head-left { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }',
      '.archm-logo {',
      '  width: 40px; height: 40px; border-radius: 11px; background: #111318;',
      '  display: grid; place-items: center; flex-shrink: 0; margin-top: 1px;',
      '  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);',
      '}',
      '.archm-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
      '.archm-title { margin: 0; font-size: 18px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; }',
      '.archm-kicker {',
      '  font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px;',
      '  background: var(--am-brand-soft); color: var(--am-brand);',
      '  border: 1px solid var(--am-brand-ring); letter-spacing: 0.02em;',
      '}',
      '.archm-sub { margin: 5px 0 0; font-size: 13px; color: var(--am-muted); line-height: 1.5; }',
      '.archm-close {',
      '  width: 32px; height: 32px; border-radius: 9px; border: 1px solid var(--am-border);',
      '  background: var(--am-bg); color: var(--am-muted); cursor: pointer;',
      '  display: grid; place-items: center; flex-shrink: 0; font-size: 15px; transition: all 140ms;',
      '}',
      '.archm-close:hover { background: var(--am-elev); color: var(--am-text); }',
      '.archm-toolbar {',
      '  padding: 10px 22px; border-bottom: 1px solid var(--am-border);',
      '  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;',
      '  background: var(--am-bg); flex-shrink: 0;',
      '}',
      '.archm-tabs { display: inline-flex; gap: 4px; padding: 3px; border-radius: 10px; background: var(--am-elev); }',
      '.archm-tab {',
      '  border: 0; background: transparent; color: var(--am-muted); cursor: pointer;',
      '  padding: 6px 13px; border-radius: 8px; font-size: 12.5px; font-weight: 600;',
      '  display: inline-flex; align-items: center; gap: 6px; transition: all 150ms; white-space: nowrap;',
      '}',
      '.archm-tab:hover { color: var(--am-text); }',
      '.archm-tab.active {',
      '  background: var(--am-bg); color: var(--am-text);',
      '  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.09), 0 0 0 1px var(--am-border);',
      '}',
      '.archm-tab-num { font-family: var(--font-mono, monospace); font-size: 11px; color: var(--am-brand); }',
      '.archm-filters { display: inline-flex; align-items: center; gap: 5px; flex-wrap: wrap; }',
      '.archm-pill {',
      '  border: 1px solid var(--am-border); background: var(--am-bg); color: var(--am-muted);',
      '  padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 550; cursor: pointer; transition: all 140ms;',
      '}',
      '.archm-pill:hover { color: var(--am-text); border-color: var(--am-border-strong); }',
      '.archm-pill.active { background: var(--am-brand-soft); color: var(--am-brand); border-color: var(--am-brand-ring); }',
      '.archm-hint { font-size: 11.5px; color: var(--am-muted); }',
      '.archm-body { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 22px 18px; background: var(--am-canvas); }',
      '.archm-svg-stage {',
      '  background: var(--am-bg); border: 1px solid var(--am-border); border-radius: 14px;',
      '  padding: 10px 12px; overflow-x: auto; -webkit-overflow-scrolling: touch;',
      '}',
      '.archm-svg { display: block; width: 100%; min-width: 680px; height: auto; user-select: none; }',
      '.archm-node { cursor: pointer; transition: opacity 180ms ease, filter 180ms ease; }',
      '.archm-node:hover .node-box { stroke: var(--am-brand); stroke-width: 2; }',
      '.archm-node.is-selected .node-box { stroke: var(--am-brand); stroke-width: 2.2; filter: drop-shadow(0 3px 10px var(--am-brand-soft)); }',
      '.archm-edge { transition: opacity 200ms ease; }',
      '.archm-dim { opacity: 0.18 !important; }',
      '.archm-callout {',
      '  margin-top: 12px; padding: 12px 15px; border-radius: 12px;',
      '  background: var(--am-bg); border: 1px solid var(--am-border);',
      '  border-left: 3px solid var(--am-brand);',
      '  display: flex; flex-direction: column; gap: 4px;',
      '}',
      '.archm-callout-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
      '.archm-callout-badge {',
      '  font-size: 10.5px; font-weight: 700; font-family: var(--font-mono, monospace);',
      '  padding: 2px 7px; border-radius: 6px; background: var(--am-brand-soft); color: var(--am-brand);',
      '}',
      '.archm-callout-title { font-size: 13.5px; font-weight: 650; color: var(--am-text); }',
      '.archm-callout-body { margin: 0; font-size: 12.5px; color: var(--am-muted); line-height: 1.62; }',
      '.archm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }',
      '.archm-card {',
      '  background: var(--am-bg); border: 1px solid var(--am-border); border-radius: 14px;',
      '  padding: 14px 16px; display: flex; flex-direction: column; gap: 7px;',
      '}',
      '.archm-card.span-2 { grid-column: 1 / -1; }',
      '.archm-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }',
      '.archm-card-tag { font-size: 11px; font-weight: 650; color: var(--am-brand); background: var(--am-brand-soft); padding: 2px 8px; border-radius: 999px; }',
      '.archm-card-guard { font-size: 11px; font-weight: 600; color: var(--am-ok); background: var(--am-ok-soft); padding: 2px 8px; border-radius: 999px; }',
      '.archm-card h3 { margin: 0; font-size: 14.5px; font-weight: 650; line-height: 1.35; letter-spacing: -0.01em; }',
      '.archm-kv { margin: 0; font-size: 12.5px; color: var(--am-muted); line-height: 1.6; }',
      '.archm-kv strong { color: var(--am-text); font-weight: 600; }',
      '.archm-tech-strip {',
      '  margin-top: 12px; padding: 11px 14px; border-radius: 12px;',
      '  background: var(--am-bg); border: 1px solid var(--am-border);',
      '  display: flex; align-items: center; gap: 7px; flex-wrap: wrap;',
      '}',
      '.archm-tech-label { font-size: 11.5px; font-weight: 650; color: var(--am-muted); margin-right: 4px; }',
      '.archm-chip {',
      '  font-size: 11.5px; font-family: var(--font-mono, monospace); padding: 3px 8px;',
      '  border-radius: 7px; background: var(--am-elev); color: var(--am-text); border: 1px solid var(--am-border);',
      '}',
      '.archm-foot {',
      '  padding: 12px 22px; border-top: 1px solid var(--am-border); background: var(--am-bg);',
      '  display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; flex-shrink: 0;',
      '}',
      '.archm-foot-note { font-size: 12px; color: var(--am-muted); }',
      '.archm-foot-actions { display: flex; align-items: center; gap: 8px; }',
      '.archm-btn {',
      '  display: inline-flex; align-items: center; justify-content: center; gap: 6px;',
      '  padding: 7px 15px; border-radius: 9px; font-size: 13px; font-weight: 600;',
      '  border: 1px solid var(--am-border); background: var(--am-bg); color: var(--am-text);',
      '  cursor: pointer; text-decoration: none; transition: all 140ms; line-height: 1.2;',
      '}',
      '.archm-btn:hover { background: var(--am-elev); }',
      '.archm-btn.primary { background: var(--am-primary-bg); color: var(--am-primary-fg); border-color: var(--am-primary-bg); }',
      '.archm-btn.primary:hover { opacity: 0.92; }',
      '@media (max-width: 720px) {',
      '  .archm-backdrop { padding: 8px; align-items: flex-end; }',
      '  .archm-dialog { max-height: 92dvh; border-radius: 16px; }',
      '  .archm-head { padding: 14px 14px 12px; }',
      '  .archm-title { font-size: 16px; }',
      '  .archm-toolbar { padding: 8px 14px; }',
      '  .archm-body { padding: 12px 14px; }',
      '  .archm-grid { grid-template-columns: 1fr; }',
      '  .archm-card.span-2 { grid-column: auto; }',
      '  .archm-foot { padding: 10px 14px; }',
      '  .archm-foot-note { display: none; }',
      '  .archm-foot-actions { width: 100%; }',
      '  .archm-foot-actions .archm-btn { flex: 1; }',
      '}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderArchSvg() {
    return (
      '<svg class="archm-svg" viewBox="0 0 880 494" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LiveDot 系统设计架构图">' +
        '<defs>' +
          '<marker id="od-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-line)"/>' +
          '</marker>' +
          '<marker id="od-arr-brand" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-brand)"/>' +
          '</marker>' +
          '<marker id="od-arr-ok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-ok)"/>' +
          '</marker>' +
        '</defs>' +

        /* Plane 1: Multi-Surface Continuity */
        '<rect x="14" y="10" width="852" height="84" rx="13" fill="var(--am-plane-fill)" stroke="var(--am-border)" stroke-width="1.2"/>' +
        '<text x="28" y="29" font-size="11" font-weight="700" fill="var(--am-muted)" letter-spacing="0.04em">01 · 多端连续性入口  MULTI-SURFACE CONTINUITY</text>' +
        '<g class="archm-node" data-node="arch-surfaces">' +
          '<rect class="node-box" x="28" y="38" width="256" height="46" rx="9" fill="var(--am-node-fill)" stroke="var(--am-brand-ring)" stroke-width="1.3"/>' +
          '<text x="42" y="57" font-size="12.5" font-weight="700" fill="var(--am-text)">Web / PWA / 零特权桌面壳</text>' +
          '<text x="42" y="74" font-size="11" fill="var(--am-muted)">共用对话优先前端 · 无本地进程/文件特权</text>' +

          '<rect class="node-box" x="312" y="38" width="256" height="46" rx="9" fill="var(--am-node-fill)" stroke="var(--am-border)" stroke-width="1.2"/>' +
          '<text x="326" y="57" font-size="12.5" font-weight="700" fill="var(--am-text)">手机随时接管与单手审批</text>' +
          '<text x="326" y="74" font-size="11" fill="var(--am-muted)">切网自动同步快照 · 运行中 Steer / Queue</text>' +

          '<rect class="node-box" x="596" y="38" width="256" height="46" rx="9" fill="var(--am-node-fill)" stroke="var(--am-border)" stroke-width="1.2"/>' +
          '<text x="610" y="57" font-size="12.5" font-weight="700" fill="var(--am-text)">外部 IM 渠道与 Webhook</text>' +
          '<text x="610" y="74" font-size="11" fill="var(--am-muted)">飞书 / TG / WA 适配 · 工作区 ACL 强校验</text>' +
        '</g>' +

        /* Connector P1 -> P2 */
        '<line x1="156" y1="94" x2="156" y2="127" stroke="var(--am-line)" stroke-width="1.4" marker-end="url(#od-arr)"/>' +
        '<line x1="440" y1="94" x2="440" y2="127" stroke="var(--am-brand)" stroke-width="1.6" marker-end="url(#od-arr-brand)"/>' +
        '<line x1="724" y1="94" x2="724" y2="127" stroke="var(--am-line)" stroke-width="1.4" marker-end="url(#od-arr)"/>' +
        '<rect x="454" y="102" width="252" height="19" rx="9" fill="var(--am-bg)" stroke="var(--am-border)" stroke-width="0.9"/>' +
        '<text x="580" y="115" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--am-muted)">HTTPS / Tailscale 加密接入 + Owner 鉴权</text>' +

        /* Plane 2: Control Plane (Holds Secrets & Policy) */
        '<rect x="14" y="130" width="852" height="132" rx="13" fill="var(--am-brand-soft)" stroke="var(--am-brand-ring)" stroke-width="1.3"/>' +
        '<text x="28" y="150" font-size="11" font-weight="700" fill="var(--am-brand)" letter-spacing="0.04em">02 · 持密钥控制面与 DURABLE 编排  CONTROL PLANE（SECRETS &amp; POLICY）</text>' +

        '<g class="archm-node is-selected" data-node="arch-durable">' +
          '<rect class="node-box" x="28" y="162" width="188" height="86" rx="10" fill="var(--am-node-fill)" stroke="var(--am-brand)" stroke-width="1.6"/>' +
          '<rect x="38" y="172" width="88" height="17" rx="5" fill="var(--am-brand-soft)"/>' +
          '<text x="45" y="184" font-size="10" font-weight="700" fill="var(--am-brand)">Pi Durable</text>' +
          '<text x="38" y="206" font-size="12.5" font-weight="700" fill="var(--am-text)">长周期检查点引擎</text>' +
          '<text x="38" y="223" font-size="10.8" fill="var(--am-muted)">按会话落盘 SQLite · 单写锁</text>' +
          '<text x="38" y="238" font-size="10.8" fill="var(--am-muted)">等审批释内存 · 强杀零重入</text>' +
        '</g>' +

        '<line x1="216" y1="205" x2="239" y2="205" stroke="var(--am-brand)" stroke-width="1.4" marker-end="url(#od-arr-brand)"/>' +

        '<g class="archm-node" data-node="arch-caps">' +
          '<rect class="node-box" x="242" y="162" width="188" height="86" rx="10" fill="var(--am-node-fill)" stroke="var(--am-border-strong)" stroke-width="1.2"/>' +
          '<rect x="252" y="172" width="96" height="17" rx="5" fill="var(--am-info-soft)"/>' +
          '<text x="259" y="184" font-size="10" font-weight="700" fill="var(--am-info)">6-Layer Manifest</text>' +
          '<text x="252" y="206" font-size="12.5" font-weight="700" fill="var(--am-text)">内核解耦与能力装配</text>' +
          '<text x="252" y="223" font-size="10.8" fill="var(--am-muted)">六层优先级合并 Skill/MCP</text>' +
          '<text x="252" y="238" font-size="10.8" fill="var(--am-muted)">内容哈希清单 · 限流自动降级</text>' +
        '</g>' +

        '<line x1="430" y1="205" x2="453" y2="205" stroke="var(--am-brand)" stroke-width="1.4" marker-end="url(#od-arr-brand)"/>' +

        '<g class="archm-node" data-node="arch-group">' +
          '<rect class="node-box" x="456" y="162" width="188" height="86" rx="10" fill="var(--am-node-fill)" stroke="var(--am-border-strong)" stroke-width="1.2"/>' +
          '<rect x="466" y="172" width="96" height="17" rx="5" fill="var(--am-info-soft)"/>' +
          '<text x="473" y="184" font-size="10" font-weight="700" fill="var(--am-info)">Multi-Dot Group</text>' +
          '<text x="466" y="206" font-size="12.5" font-weight="700" fill="var(--am-text)">多 Dot 受控群聊调度</text>' +
          '<text x="466" y="223" font-size="10.8" fill="var(--am-muted)">结构化发言协议 · 预算上限</text>' +
          '<text x="466" y="238" font-size="10.8" fill="var(--am-muted)">等审批自动挂起让出发言槽</text>' +
        '</g>' +

        '<line x1="644" y1="205" x2="667" y2="205" stroke="var(--am-brand)" stroke-width="1.4" marker-end="url(#od-arr-brand)"/>' +

        '<g class="archm-node" data-node="arch-control">' +
          '<rect class="node-box" x="670" y="162" width="182" height="86" rx="10" fill="var(--am-node-fill)" stroke="var(--am-warn)" stroke-width="1.4"/>' +
          '<rect x="680" y="172" width="98" height="17" rx="5" fill="var(--am-warn-soft)"/>' +
          '<text x="687" y="184" font-size="10" font-weight="700" fill="var(--am-warn)">Zero-Key Proxy</text>' +
          '<text x="680" y="206" font-size="12.5" font-weight="700" fill="var(--am-text)">鉴权与审批安全边界</text>' +
          '<text x="680" y="223" font-size="10.8" fill="var(--am-muted)">HMAC 签名代理 · 实时重算权限</text>' +
          '<text x="680" y="238" font-size="10.8" fill="var(--am-muted)">高危调用摘要加密走审批</text>' +
        '</g>' +

        /* Security Boundary + clean connectors terminating at Plane 3 top edge */
        '<line x1="158" y1="262" x2="158" y2="294" stroke="var(--am-line)" stroke-width="1.4" marker-end="url(#od-arr)"/>' +
        '<line x1="722" y1="262" x2="722" y2="294" stroke="var(--am-line)" stroke-width="1.4" marker-end="url(#od-arr)"/>' +
        '<line x1="24" y1="278" x2="856" y2="278" stroke="var(--am-warn)" stroke-width="1.2" stroke-dasharray="5 4"/>' +
        '<rect x="256" y="268" width="368" height="20" rx="9" fill="var(--am-bg)" stroke="var(--am-warn)" stroke-width="0.9"/>' +
        '<text x="440" y="281.5" text-anchor="middle" font-size="10.5" font-weight="650" fill="var(--am-warn)">零密钥信任边界（云端执行器无明文凭据 · 设备无公网入站端口）</text>' +

        /* Plane 3: Keyless Execution & Device Plane */
        '<rect x="14" y="297" width="852" height="100" rx="13" fill="var(--am-plane-fill)" stroke="var(--am-border)" stroke-width="1.2"/>' +
        '<text x="28" y="316" font-size="11" font-weight="700" fill="var(--am-muted)" letter-spacing="0.04em">03 · 无密钥执行面与端侧桥接  KEYLESS EXECUTION &amp; DEVICE PLANE</text>' +

        '<g class="archm-node" data-node="arch-exec">' +
          '<rect class="node-box" x="28" y="325" width="260" height="60" rx="10" fill="var(--am-node-fill)" stroke="var(--am-brand-ring)" stroke-width="1.3"/>' +
          '<text x="42" y="345" font-size="12.5" font-weight="700" fill="var(--am-text)">Host / Docker / Cloud DO 三轨</text>' +
          '<text x="42" y="363" font-size="10.8" fill="var(--am-muted)">低延迟本机 · 只读容器 · 云端常开离线推进</text>' +
          '<text x="42" y="377" font-size="10.2" font-weight="600" fill="var(--am-brand)">无明文密钥 · 回调控制面代理执行</text>' +
        '</g>' +

        '<g class="archm-node" data-node="arch-device">' +
          '<rect class="node-box" x="310" y="325" width="260" height="60" rx="10" fill="var(--am-node-fill)" stroke="var(--am-info)" stroke-width="1.3"/>' +
          '<text x="324" y="345" font-size="12.5" font-weight="700" fill="var(--am-text)">个人设备出站长轮询节点</text>' +
          '<text x="324" y="363" font-size="10.8" fill="var(--am-muted)">白名单文件清单 · 单次时效只读授权</text>' +
          '<text x="324" y="377" font-size="10.2" font-weight="600" fill="var(--am-info)">离线自动挂起 · 绝不静默漂移</text>' +
        '</g>' +

        '<g class="archm-node" data-node="arch-automation">' +
          '<rect class="node-box" x="592" y="325" width="260" height="60" rx="10" fill="var(--am-node-fill)" stroke="var(--am-warn)" stroke-width="1.3"/>' +
          '<text x="606" y="345" font-size="12.5" font-weight="700" fill="var(--am-text)">受控桌面 / 浏览器与智能家居</text>' +
          '<text x="606" y="363" font-size="10.8" fill="var(--am-muted)">单资源屏幕租约 · 禁用任意脚本 · home_* 工具</text>' +
          '<text x="606" y="377" font-size="10.2" font-weight="600" fill="var(--am-warn)">人类接管即原子暂停 · 截图用后即焚</text>' +
        '</g>' +

        /* Connector P3 -> P4 */
        '<line x1="440" y1="397" x2="440" y2="416" stroke="var(--am-ok)" stroke-width="1.4" marker-end="url(#od-arr-ok)"/>' +

        /* Plane 4: Memory & Observability */
        '<g class="archm-node" data-node="arch-memory">' +
          '<rect class="node-box" x="14" y="419" width="852" height="64" rx="13" fill="var(--am-node-fill)" stroke="var(--am-ok)" stroke-width="1.3"/>' +
          '<text x="28" y="439" font-size="11" font-weight="700" fill="var(--am-ok)" letter-spacing="0.04em">04 · 分层记忆治理与非阻塞评测进化  MEMORY GOVERNANCE &amp; OBSERVABILITY</text>' +
          '<rect x="28" y="448" width="224" height="24" rx="6" fill="var(--am-elev)"/>' +
          '<text x="140" y="464" text-anchor="middle" font-size="11" font-weight="600" fill="var(--am-text)">Workspace Memory v2（CAS + 版本授权）</text>' +
          '<line x1="254" y1="460" x2="276" y2="460" stroke="var(--am-ok)" stroke-width="1.4" marker-end="url(#od-arr-ok)"/>' +
          '<rect x="280" y="448" width="164" height="24" rx="6" fill="var(--am-elev)"/>' +
          '<text x="362" y="464" text-anchor="middle" font-size="11" font-weight="600" fill="var(--am-text)">启动上下文预算熔断</text>' +
          '<line x1="446" y1="460" x2="468" y2="460" stroke="var(--am-ok)" stroke-width="1.4" marker-end="url(#od-arr-ok)"/>' +
          '<rect x="472" y="448" width="194" height="24" rx="6" fill="var(--am-elev)"/>' +
          '<text x="569" y="464" text-anchor="middle" font-size="11" font-weight="600" fill="var(--am-text)">OTel / Langfuse（3s 熔断零阻塞）</text>' +
          '<line x1="668" y1="460" x2="690" y2="460" stroke="var(--am-ok)" stroke-width="1.4" marker-end="url(#od-arr-ok)"/>' +
          '<rect x="694" y="448" width="158" height="24" rx="6" fill="var(--am-ok-soft)"/>' +
          '<text x="773" y="464" text-anchor="middle" font-size="11" font-weight="700" fill="var(--am-ok)">干净快照分变量对照评测</text>' +
        '</g>' +
      '</svg>'
    );
  }

  function renderFsmSvg() {
    return (
      '<svg class="archm-svg" viewBox="0 0 880 426" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LiveDot Pi Durable 长周期任务与跨端审批状态机">' +
        '<defs>' +
          '<marker id="od-fsm-brand" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-brand)"/>' +
          '</marker>' +
          '<marker id="od-fsm-ok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-ok)"/>' +
          '</marker>' +
          '<marker id="od-fsm-warn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-warn)"/>' +
          '</marker>' +
          '<marker id="od-fsm-err" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--am-err)"/>' +
          '</marker>' +
        '</defs>' +

        /* EDGES */
        /* O1 -> O2 */
        '<g class="archm-edge" data-paths="main suspend recovery">' +
          '<line x1="184" y1="74" x2="226" y2="74" stroke="var(--am-brand)" stroke-width="1.8" marker-end="url(#od-fsm-brand)"/>' +
          '<text x="205" y="65" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-brand)">分配轨</text>' +
        '</g>' +

        /* O2 <-> O3 (Steer/Queue) */
        '<g class="archm-edge" data-paths="recovery">' +
          '<line x1="416" y1="64" x2="466" y2="64" stroke="var(--am-brand)" stroke-width="1.6" marker-end="url(#od-fsm-brand)"/>' +
          '<line x1="466" y1="86" x2="416" y2="86" stroke="var(--am-brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#od-fsm-brand)"/>' +
          '<text x="441" y="56" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--am-brand)">插话</text>' +
          '<text x="441" y="99" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--am-brand)">重排</text>' +
        '</g>' +

        /* O2 -> O4 top arc (main complete) */
        '<g class="archm-edge" data-paths="main">' +
          '<path d="M 322 40 C 322 10, 772 10, 772 38" fill="none" stroke="var(--am-ok)" stroke-width="1.7" marker-end="url(#od-fsm-ok)"/>' +
          '<rect x="466" y="9" width="166" height="17" rx="8" fill="var(--am-bg)" stroke="var(--am-border)" stroke-width="0.8"/>' +
          '<text x="549" y="21" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-ok)">SSE 完整结束校验通过</text>' +
        '</g>' +

        /* O3 -> O4 */
        '<g class="archm-edge" data-paths="main recovery">' +
          '<line x1="642" y1="74" x2="684" y2="74" stroke="var(--am-ok)" stroke-width="1.6" marker-end="url(#od-fsm-ok)"/>' +
        '</g>' +

        /* O2 -> O5 (approval) */
        '<g class="archm-edge" data-paths="suspend">' +
          '<line x1="252" y1="108" x2="252" y2="174" stroke="var(--am-warn)" stroke-width="1.8" marker-end="url(#od-fsm-warn)"/>' +
          '<rect x="192" y="131" width="114" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-warn)" stroke-width="0.8"/>' +
          '<text x="249" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-warn)">高危工具参数锁</text>' +
        '</g>' +

        /* O5 -> O2 (mobile approve wake) */
        '<g class="archm-edge" data-paths="suspend">' +
          '<line x1="354" y1="178" x2="354" y2="111" stroke="var(--am-ok)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#od-fsm-ok)"/>' +
          '<rect x="316" y="131" width="106" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-ok)" stroke-width="0.8"/>' +
          '<text x="369" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-ok)">批复原位唤醒</text>' +
        '</g>' +

        /* O2 -> O6 (device offline / human takeover) */
        '<g class="archm-edge" data-paths="suspend">' +
          '<path d="M 390 108 L 390 121 L 520 121 L 520 174" fill="none" stroke="var(--am-warn)" stroke-width="1.7" marker-end="url(#od-fsm-warn)"/>' +
          '<rect x="448" y="131" width="144" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-warn)" stroke-width="0.8"/>' +
          '<text x="520" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-warn)">离线 / 人类接管屏幕</text>' +
        '</g>' +

        /* O6 -> O2 (resume lease, clean right-top corridor) */
        '<g class="archm-edge" data-paths="suspend">' +
          '<path d="M 664 178 L 664 114 L 408 114" fill="none" stroke="var(--am-ok)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#od-fsm-ok)"/>' +
          '<rect x="614" y="131" width="104" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-ok)" stroke-width="0.8"/>' +
          '<text x="666" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-ok)">租约恢复续跑</text>' +
        '</g>' +

        /* O2 -> O7 (crash recovery — dedicated outer-left channel x=68) */
        '<g class="archm-edge" data-paths="recovery">' +
          '<path d="M 230 92 L 68 92 L 68 344 L 154 344" fill="none" stroke="var(--am-brand)" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#od-fsm-brand)"/>' +
          '<rect x="14" y="204" width="110" height="20" rx="8" fill="var(--am-bg)" stroke="var(--am-brand)" stroke-width="0.8"/>' +
          '<text x="69" y="217" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-brand)">进程强杀 / 重启</text>' +
        '</g>' +

        /* O7 -> O2 (zero duplicate resume — dedicated inner-left channel x=140) */
        '<g class="archm-edge" data-paths="recovery">' +
          '<path d="M 278 308 L 278 274 L 140 274 L 140 116 L 226 116" fill="none" stroke="var(--am-ok)" stroke-width="1.6" marker-end="url(#od-fsm-ok)"/>' +
          '<rect x="150" y="264" width="144" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-ok)" stroke-width="0.8"/>' +
          '<text x="222" y="277" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-ok)">校验摘要 · 零重入续跑</text>' +
        '</g>' +

        /* O5 / O6 -> O8 (ambiguous failure frozen) */
        '<g class="archm-edge" data-paths="recovery">' +
          '<path d="M 390 230 L 424 230 L 424 344 L 460 344" fill="none" stroke="var(--am-err)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#od-fsm-err)"/>' +
          '<path d="M 592 246 L 592 306" fill="none" stroke="var(--am-err)" stroke-width="1.7" marker-end="url(#od-fsm-err)"/>' +
          '<rect x="504" y="264" width="176" height="19" rx="8" fill="var(--am-bg)" stroke="var(--am-err)" stroke-width="0.8"/>' +
          '<text x="592" y="277" text-anchor="middle" font-size="10" font-weight="600" fill="var(--am-err)">写入结果不确定 · 冻结待核对</text>' +
        '</g>' +

        /* NODES */
        '<g class="archm-node" data-node="fsm-ckpt" data-paths="main suspend recovery">' +
          '<rect class="node-box" x="20" y="42" width="162" height="64" rx="11" fill="var(--am-node-fill)" stroke="var(--am-border-strong)" stroke-width="1.4"/>' +
          '<text x="101" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-text)">Checkpointed</text>' +
          '<text x="101" y="88" text-anchor="middle" font-size="10.8" fill="var(--am-muted)">单写者锁 · 摘要落盘</text>' +
        '</g>' +

        '<g class="archm-node is-selected" data-node="fsm-running" data-paths="main suspend recovery">' +
          '<rect class="node-box" x="230" y="42" width="184" height="64" rx="11" fill="var(--am-node-fill)" stroke="var(--am-brand)" stroke-width="1.8"/>' +
          '<text x="322" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-text)">Running (Durable)</text>' +
          '<text x="322" y="88" text-anchor="middle" font-size="10.8" fill="var(--am-muted)">Host / Docker / DO 流式推进</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-steer" data-paths="main recovery">' +
          '<rect class="node-box" x="470" y="42" width="170" height="64" rx="11" fill="var(--am-node-fill)" stroke="var(--am-info)" stroke-width="1.4"/>' +
          '<text x="555" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-text)">Steered / Queued</text>' +
          '<text x="555" y="88" text-anchor="middle" font-size="10.8" fill="var(--am-muted)">运行中插话纠偏 / 排队</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-done" data-paths="main recovery">' +
          '<rect class="node-box" x="688" y="42" width="168" height="64" rx="11" fill="var(--am-ok-soft)" stroke="var(--am-ok)" stroke-width="1.6"/>' +
          '<text x="772" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-ok)">Completed</text>' +
          '<text x="772" y="88" text-anchor="middle" font-size="10.8" fill="var(--am-text)">记忆回执 · 异步 Trace</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-approval" data-paths="suspend recovery">' +
          '<rect class="node-box" x="158" y="178" width="232" height="68" rx="11" fill="var(--am-warn-soft)" stroke="var(--am-warn)" stroke-width="1.6"/>' +
          '<text x="274" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-warn)">Suspended: Awaiting Approval</text>' +
          '<text x="274" y="225" text-anchor="middle" font-size="10.8" fill="var(--am-text)">释放内存实例 · 手机批复原位唤醒</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-device" data-paths="suspend recovery">' +
          '<rect class="node-box" x="462" y="178" width="256" height="68" rx="11" fill="var(--am-warn-soft)" stroke="var(--am-warn)" stroke-width="1.5"/>' +
          '<text x="590" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-warn)">Waiting Device / Screen Lease</text>' +
          '<text x="590" y="225" text-anchor="middle" font-size="10.8" fill="var(--am-text)">设备离线挂起 · 人类接管即原子暂停</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-recover" data-paths="recovery">' +
          '<rect class="node-box" x="158" y="310" width="240" height="68" rx="11" fill="var(--am-node-fill)" stroke="var(--am-brand)" stroke-width="1.5"/>' +
          '<text x="278" y="337" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-brand)">Crash Recovery (Re-hydrated)</text>' +
          '<text x="278" y="357" text-anchor="middle" font-size="10.8" fill="var(--am-muted)">按 SQLite 检查点恢复 · 零重复写入</text>' +
        '</g>' +

        '<g class="archm-node" data-node="fsm-frozen" data-paths="recovery">' +
          '<rect class="node-box" x="464" y="310" width="256" height="68" rx="11" fill="var(--am-err-soft)" stroke="var(--am-err)" stroke-width="1.6"/>' +
          '<text x="592" y="337" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--am-err)">Ambiguous Failure Frozen</text>' +
          '<text x="592" y="357" text-anchor="middle" font-size="10.8" fill="var(--am-text)">四级副作用分级 · 严禁盲目自动重试</text>' +
        '</g>' +

        /* Clean bottom legend bar */
        '<rect x="20" y="394" width="840" height="24" rx="7" fill="var(--am-plane-fill)" stroke="var(--am-border)" stroke-width="0.9"/>' +
        '<circle cx="40" cy="406" r="4" fill="var(--am-brand)"/>' +
        '<text x="50" y="410" font-size="10.5" font-weight="600" fill="var(--am-muted)">Durable 持久化主链 / 续跑</text>' +
        '<circle cx="232" cy="406" r="4" fill="var(--am-warn)"/>' +
        '<text x="242" y="410" font-size="10.5" font-weight="600" fill="var(--am-muted)">零内存审批与设备租约挂起</text>' +
        '<circle cx="430" cy="406" r="4" fill="var(--am-err)"/>' +
        '<text x="440" y="410" font-size="10.5" font-weight="600" fill="var(--am-muted)">模糊副作用冻结待核对</text>' +
        '<circle cx="604" cy="406" r="4" fill="var(--am-ok)"/>' +
        '<text x="614" y="410" font-size="10.5" font-weight="600" fill="var(--am-muted)">校验收敛与原位唤醒</text>' +
        '<text x="848" y="410" text-anchor="end" font-size="10" fill="var(--am-muted)">点击任意状态查看边界</text>' +
      '</svg>'
    );
  }

  function renderHighlightsHtml() {
    return (
      '<div class="archm-grid">' +
        HIGHLIGHTS.map(function (h, idx) {
          var cls = idx === HIGHLIGHTS.length - 1 && HIGHLIGHTS.length % 2 === 1 ? 'archm-card span-2' : 'archm-card';
          return (
            '<article class="' + cls + '">' +
              '<div class="archm-card-top">' +
                '<span class="archm-card-tag">' + h.tag + '</span>' +
                '<span class="archm-card-guard">' + h.guard + '</span>' +
              '</div>' +
              '<h3>' + h.title + '</h3>' +
              '<p class="archm-kv"><strong>痛点：</strong>' + h.pain + '</p>' +
              '<p class="archm-kv"><strong>设计：</strong>' + h.design + '</p>' +
            '</article>'
          );
        }).join('') +
      '</div>' +
      '<div class="archm-tech-strip">' +
        '<span class="archm-tech-label">架构组成</span>' +
        TECH_TAGS.map(function (t) { return '<span class="archm-chip">' + t + '</span>'; }).join('') +
      '</div>'
    );
  }

  function markSeen() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
  }

  function openModal(initialTab) {
    injectStyles();
    var existing = document.getElementById(MODAL_ID);
    if (existing) existing.remove();

    var activeTab = initialTab || 'arch';
    var activeFsmPath = 'all';
    var selectedNode = { arch: 'arch-durable', fsm: 'fsm-running' };

    var wrap = document.createElement('div');
    wrap.className = 'archm-backdrop';
    wrap.id = MODAL_ID;
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'LiveDot-archm-title');

    function close() {
      markSeen();
      document.removeEventListener('keydown', onKey);
      wrap.remove();
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    function renderCallout(nodeId) {
      var info = NODE_NOTES[nodeId];
      if (!info) return '';
      return (
        '<div class="archm-callout">' +
          '<div class="archm-callout-head">' +
            '<span class="archm-callout-badge">' + info.badge + '</span>' +
            '<span class="archm-callout-title">' + info.title + '</span>' +
          '</div>' +
          '<p class="archm-callout-body">' + info.body + '</p>' +
        '</div>'
      );
    }

    function applyFsmFilter() {
      if (activeTab !== 'fsm') return;
      var nodes = wrap.querySelectorAll('.archm-svg [data-paths]');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (activeFsmPath === 'all') {
          el.classList.remove('archm-dim');
        } else {
          var paths = (el.getAttribute('data-paths') || '').split(/\s+/);
          if (paths.indexOf(activeFsmPath) >= 0) el.classList.remove('archm-dim');
          else el.classList.add('archm-dim');
        }
      }
    }

    function renderContent() {
      var toolbarRight = activeTab === 'fsm'
        ? '<div class="archm-filters">' +
            '<button class="archm-pill ' + (activeFsmPath === 'all' ? 'active' : '') + '" data-fsm-path="all" type="button">全部路径</button>' +
            '<button class="archm-pill ' + (activeFsmPath === 'main' ? 'active' : '') + '" data-fsm-path="main" type="button">检查点主链</button>' +
            '<button class="archm-pill ' + (activeFsmPath === 'suspend' ? 'active' : '') + '" data-fsm-path="suspend" type="button">审批与设备挂起</button>' +
            '<button class="archm-pill ' + (activeFsmPath === 'recovery' ? 'active' : '') + '" data-fsm-path="recovery" type="button">插话 / 续跑 / 冻结</button>' +
          '</div>'
        : activeTab === 'arch'
          ? '<span class="archm-hint">点击图中任意架构模块，查看设计边界说明</span>'
          : '<span class="archm-hint">痛点 → 架构设计 → 工程保障（简历亮点同步）</span>';

      var bodyHtml = '';
      if (activeTab === 'arch') {
        bodyHtml = '<div class="archm-svg-stage">' + renderArchSvg() + '</div>' + renderCallout(selectedNode.arch);
      } else if (activeTab === 'fsm') {
        bodyHtml = '<div class="archm-svg-stage">' + renderFsmSvg() + '</div>' + renderCallout(selectedNode.fsm);
      } else {
        bodyHtml = renderHighlightsHtml();
      }

      wrap.innerHTML =
        '<div class="archm-dialog">' +
          '<header class="archm-head">' +
            '<div class="archm-head-left">' +
              '<div class="archm-logo" aria-hidden="true">' +
                '<svg width="24" height="24" viewBox="0 0 64 64"><rect x="10" y="14" width="44" height="36" rx="16" fill="#ffffff"/><rect x="21" y="26" width="6.5" height="12" rx="3.2" fill="#1456f0"/><rect x="36.5" y="26" width="6.5" height="12" rx="3.2" fill="#1456f0"/></svg>' +
              '</div>' +
              '<div>' +
                '<div class="archm-title-row">' +
                  '<h2 class="archm-title" id="LiveDot-archm-title">LiveDot · 设计架构导览</h2>' +
                  '<span class="archm-kicker">多端 Personal Agent 基础设施</span>' +
                '</div>' +
                '<p class="archm-sub">以「Pi Durable 长周期检查点、控制面与无密钥执行面分离、受控个人设备/桌面桥接及防污染工作区记忆」支撑跨设备持续委托。</p>' +
              '</div>' +
            '</div>' +
            '<button class="archm-close" id="archm-close" type="button" aria-label="关闭">✕</button>' +
          '</header>' +

          '<div class="archm-toolbar">' +
            '<div class="archm-tabs" role="tablist">' +
              '<button class="archm-tab ' + (activeTab === 'arch' ? 'active' : '') + '" data-tab="arch" role="tab" type="button"><span class="archm-tab-num">01</span> 架构全景</button>' +
              '<button class="archm-tab ' + (activeTab === 'fsm' ? 'active' : '') + '" data-tab="fsm" role="tab" type="button"><span class="archm-tab-num">02</span> 核心状态机</button>' +
              '<button class="archm-tab ' + (activeTab === 'highlights' ? 'active' : '') + '" data-tab="highlights" role="tab" type="button"><span class="archm-tab-num">03</span> 核心架构亮点</button>' +
            '</div>' +
            toolbarRight +
          '</div>' +

          '<div class="archm-body">' + bodyHtml + '</div>' +

          '<footer class="archm-foot">' +
            '<div class="archm-foot-note">展示完整多端与云端设计架构 · 当前演示站为纯静态交互工作台</div>' +
            '<div class="archm-foot-actions">' +
              '<button class="archm-btn primary" id="archm-enter" type="button">进入交互演示</button>' +
            '</div>' +
          '</footer>' +
        '</div>';

      wrap.querySelector('#archm-close').onclick = close;
      wrap.querySelector('#archm-enter').onclick = close;

      var tabBtns = wrap.querySelectorAll('[data-tab]');
      for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].onclick = function () {
          activeTab = this.getAttribute('data-tab');
          renderContent();
        };
      }

      var fsmBtns = wrap.querySelectorAll('[data-fsm-path]');
      for (var j = 0; j < fsmBtns.length; j++) {
        fsmBtns[j].onclick = function () {
          activeFsmPath = this.getAttribute('data-fsm-path');
          renderContent();
        };
      }

      var nodeEls = wrap.querySelectorAll('.archm-node[data-node]');
      var currentSel = activeTab === 'arch' ? selectedNode.arch : selectedNode.fsm;
      for (var k = 0; k < nodeEls.length; k++) {
        var el = nodeEls[k];
        if (el.getAttribute('data-node') === currentSel) el.classList.add('is-selected');
        else el.classList.remove('is-selected');
        el.onclick = function () {
          var id = this.getAttribute('data-node');
          if (activeTab === 'arch') selectedNode.arch = id;
          else if (activeTab === 'fsm') selectedNode.fsm = id;
          renderContent();
        };
      }

      applyFsmFilter();
    }

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) close();
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(wrap);
    renderContent();
  }

  window.openProjectArchModal = openModal;

  function autoMount() {
    if (document.getElementById(MODAL_ID)) return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch (e) {}
    openModal('arch');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
