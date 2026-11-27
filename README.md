# LiveDot

<p align="center">
  <img src="livedot-demo-docs/livedot-desktop-chat.png" alt="LiveDot 桌面端生活个人智能体对话界面" width="100%" />
</p>

<p align="center">
  <strong>一个把行程、兴趣、美食、家居和生活灵感放在一起的个人 Agent</strong><br />
  用一句话交代生活琐事，让多个 Dot 分工处理，并把需要你确认的动作单独留出来。
</p>

<p align="center">
  <a href="https://github.com/treasuresyq/LiveDot-Personal-Agent">GitHub</a> ·
  <a href="https://livedot.treasuresyq.top">在线演示</a> ·
  <a href="https://livedot.treasuresyq.top/mobile">移动端演示</a> ·
  <a href="DESIGN.md">设计规范</a> ·
  <a href="docs/API.md">API</a> ·
  <a href="SECURITY.md">安全策略</a>
</p>

## 产品定位

LiveDot 面向日常生活场景，是一个“对话入口 + 多个专项 Dot + 人工确认边界”的个人智能体演示。它把周末出行、兴趣追踪、美食探店、番剧漫画、NBA 与演艺动态、家居场景和生活收藏组织在同一个工作台里。

用户不需要在多个应用之间反复切换，可以直接问 LiveDot：周末去哪、今晚吃什么、本周追什么、明早有没有比赛、家里场景怎么调。助手先给结论，再展开依据、备选和需要确认的动作。

- **轻生活节奏**：周末不赶早，行程保留缓冲，不为长时间排队买单。
- **出行与美食**：比较路线和预算，串起顺路探店，预订和支付前保留人工批准。
- **兴趣追踪**：整理番剧更新、NBA 看点、艺人动态和科技人物公开观点。
- **家居与收藏**：执行普通家居场景，高风险设备单独审批；管理想去、想买和灵感清单。
- **受控协作**：7 个感叹号 Dot 对应 7 条待审批事项，高风险动作不会在后台静默完成。

当前仓库里的 `public/` 是 LiveDot 的静态高保真演示层，使用虚构数据，纯静态运行，不调用真实模型、不发起真实支付、不连接后端。根目录的 `src/`、`web/`、`apps/`、`container/` 与 `shared/` 是后续落地的源码底座。

## 界面预览

下面是 LiveDot 本地静态演示站的真实截图，覆盖桌面端对话、出行 Dot、群聊协作、工作区和移动端。

<p align="center">
  <img src="livedot-demo-docs/livedot-desktop-chat.png" alt="LiveDot 桌面端主对话" width="900" />
</p>

<p align="center">
  <img src="livedot-demo-docs/livedot-travel-agent.png" alt="LiveDot 远行出行规划" width="900" />
</p>

<p align="center">
  <img src="livedot-demo-docs/livedot-group-chat.png" alt="LiveDot 周末去哪儿群聊协作" width="900" />
</p>

<p align="center">
  <img src="livedot-demo-docs/livedot-workspace.png" alt="LiveDot 我的工作与审批" width="900" />
</p>

<p align="center">
  <img src="livedot-demo-docs/livedot-memory.png" alt="LiveDot 工作区记忆" width="900" />
</p>

<p align="center">
  <img src="livedot-demo-docs/livedot-mobile-chat.png" alt="LiveDot 移动端对话" width="420" />
</p>

<p align="center">
  <a href="https://livedot.treasuresyq.top">打开桌面端演示</a> ·
  <a href="https://livedot.treasuresyq.top/mobile">打开移动端演示</a>
</p>

## 演示中的 Dot 与群聊

主 Dot 为“小点”。8 个专项 Dot 分别是：

1. 远行 · 出行与行程陪伴
2. 观澜 · 人物观点雷达
3. 知微 · 兴趣情报助理
4. 栖居 · 居家生活管家
5. 拾味 · 城市美食雷达
6. 次元 · 番剧漫画追踪
7. 逐星 · 演艺与赛事动态
8. 拾光 · 生活灵感与收藏

6 个群聊分别是：周末去哪儿小队、追番补番互助群、NBA 赛后聊聊群、城市小吃探店群、追星情报交换群、大佬观点摘录群。

## 静态演示边界

- 所有客户称呼、行程、价格、赛程、观点、记忆与审批均为演示数据。
- 预订、支付、购票、外发、设备控制只显示可审计回执或待批准提案，不会真的执行。
- “需要你处理”显示 7 条待确认事项；每个带感叹号的 Dot 都有对应审批入口。
- 架构导览展示的是工程能力边界，不表示本页面已连接真实后端或模型。
- 个人署名统一为 **TreasuresYQ**。

## 本地运行

只启动静态演示：

~~~bash
python3 -m http.server 4176 --directory public
~~~

打开：

- 桌面：<http://127.0.0.1:4176/>
- 移动端：<http://127.0.0.1:4176/mobile.html>

静态部署配置位于仓库根目录：

- `vercel.json`：输出目录为 `public`，并把 `/mobile` 重写到 `mobile.html`
- `wrangler.jsonc`：Worker 名 `livedot-demo`，入口 `livedot-demo-worker/worker.js`
- `livedot-demo-worker/worker.js`：处理 `/mobile` 到 `/mobile.html` 的重写

## 源码工程

根目录源码沿用已有 Agent 工程底座，包括 Backend、Web Client、Agent Runner、Electron Desktop、Workspace、Session、Memory、Skills、MCP 与执行安全边界。为保持源码兼容，部分内部环境变量、包名、协议键和镜像标签仍保留历史名称；它们不是 LiveDot 演示层品牌。

常用命令：

| 命令 | 说明 |
| --- | --- |
| npm install | 安装根目录依赖 |
| npm --prefix web install | 安装 Web Client 依赖 |
| npm run dev:all | 启动 Backend 与 Vite Web Client |
| npm run build:all | 构建 Backend、Web Client 与 Agent Runner |
| npm test -- --run | 运行 Vitest 测试 |
| npm run desktop:dev | 启动 Electron Desktop 开发模式 |

更完整的工程说明见 [DESIGN.md](DESIGN.md)、[docs/API.md](docs/API.md)、[docs/ACL-MATRIX.md](docs/ACL-MATRIX.md) 与 [SECURITY.md](SECURITY.md)。

## 项目状态

LiveDot 当前完成的是静态高保真演示层：桌面与移动端界面、8 个生活化 Dot、6 个群聊、长对话、7 条待审批事项、目标、记忆和例行任务。根目录源码提供后续真实产品化基础，但演示数据不代表真实数据源、真实模型调用、真实预订或支付能力已经接入。

## License

本项目保留源码工程的 MIT License，详见 [LICENSE](LICENSE)。LiveDot 品牌与演示内容由 **TreasuresYQ** 定制；使用或再分发时请同时遵守许可证、第三方依赖与数据平台规则。
