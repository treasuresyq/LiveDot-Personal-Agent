# LumenHub · 个人助手

<p align="center">
  <img src="docs/lumenhub-readme-hero.svg" alt="LumenHub 演艺档期个人助手：聚合艺人的演出、直播、线下活动与商务合作可用时段" width="100%" />
</p>

<p align="center">
  <strong>一句话查到：某位艺人最近什么时候营业、在哪、能不能约。</strong><br />
  面向文娱 / 演艺经纪场景的娱乐向 Personal Agent 演示站。
</p>

<p align="center">
  <a href="https://github.com/treasuresyq/LumenHub-Personal-Agent">源码</a> ·
  <a href="https://lumenhub.treasuresyq.top">在线演示</a> ·
  <a href="https://lumenhub.treasuresyq.top/mobile">移动端</a> ·
  <a href="opendot-source/README.md">底层源码快照</a>
</p>

<p align="center">
  <img alt="status" src="https://img.shields.io/badge/status-demo--ready-c2410c?style=flat-square" />
  <img alt="deployment" src="https://img.shields.io/badge/deploy-Cloudflare%20Worker-f97316?style=flat-square" />
  <img alt="frontend" src="https://img.shields.io/badge/frontend-static%20HTML%20%2B%20CSS%20%2B%20JS-7c2d12?style=flat-square" />
  <img alt="license" src="https://img.shields.io/badge/source%20snapshot-MIT%20upstream-92400e?style=flat-square" />
</p>

---

## 这是什么

LumenHub 是一个以“档期可用性”为核心的个人智能助手界面。它把原本分散在艺人日历、团队消息、直播排期和商务 brief 里的信息，收束成一条可以直接对话的查询路径：

> 查艺人 → 判断可约性 → 给出时间 / 地点 / 类型 → 标注来源与更新时间 → 生成下一步商务动作

当前仓库提供两层内容：

| 层级 | 内容 | 适合谁 |
| --- | --- | --- |
| **LumenHub Demo** | 已完成品牌去重与演艺经纪行业改造的静态演示站 | 想直接体验产品叙事的人 |
| **OpenDot Source Snapshot** | `opendot-source/` 下的完整上游工程源码快照 | 想研究 Agent / Workspace / Runtime 架构的人 |

这两层有意分开：演示站服务于作品展示，源码快照服务于工程追溯，不把“静态演示能力”包装成已经上线的完整 Agent 后端。

## 先看产品

### 主要查询

- **档期 · 日历检索**：按艺人、城市、合作类型查找营业窗口。
- **邀约 · 商务准备**：把可约窗口整理成品牌 brief 和预沟通草案。
- **核验 · 信息新鲜度**：展示档期来源、更新时间和团队最终确认状态。
- **跨设备接续**：桌面工作台与移动端查询路径保持一致。

### 示例对话

```text
你：查一下林夏最近什么时候营业，上海有没有可以约的直播或线下活动？

Lumen：结论：林夏最近有 2 个可继续沟通的窗口。
      11 月 28 日 19:00—22:00｜上海 · 直播间｜直播合作｜可约，需品牌 brief
      11 月 30 日 13:00—18:00｜上海 · 静安｜线下活动｜可约，档期待团队最终确认
      信息更新时间：今天 09:42。
```

## 设计方向

这个 README 和产品界面都采用同一套“暖琥珀档期台历”视觉：

- **琥珀橙** `#c2410c`：代表正在发生、值得推进的营业窗口。
- **深棕黑** `#431407`：承载标题、证据与业务语义。
- **奶油白 / 杏色**：让信息像一张经纪团队会反复翻看的纸面排期。
- **对话优先**：产品第一眼是助手和查询结果，不是后台仪表盘。

视觉组织参考了 [OpenDesign](https://github.com/treasuresyq/open-design) 所倡导的“设计系统先行、作品集式 README、可验证交付”方法，但本项目的内容、品牌和配色均为 LumenHub 定制。

## 工作原理

```text
┌─────────────────────────────────────────────────────────────┐
│ LumenHub Demo · Desktop / Mobile                            │
│ 对话查询 · 档期列表 · 商务预沟通 · 审批提示                  │
└──────────────────────────────┬──────────────────────────────┘
                               │ static assets / route rewrite
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ Cloudflare Worker                                            │
│ /mobile → /mobile.html · 其他请求 → ASSETS                  │
└──────────────────────────────┬──────────────────────────────┘
                               │ current demo data
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ Entertainment availability model                             │
│ 艺人 · 城市 · 活动类型 · 时间窗口 · 来源 · 新鲜度 · 可约性   │
└─────────────────────────────────────────────────────────────┘

Engineering reference layer: opendot-source/
Agent profile · Workspace · Session · Memory · Skills · MCP · ACL
```

## 仓库结构

```text
LumenHub-Personal-Agent/
├── public/                    # LumenHub 静态演示站
│   ├── index.html             # 桌面端
│   ├── mobile.html            # 移动端
│   ├── data.js                # 演艺行业演示数据
│   ├── views.js / app.js      # 视图与交互引擎
│   └── styles.css / mobile.css
├── src/worker.js              # Cloudflare Worker 路由入口
├── vercel.json                # Vercel 静态部署配置
├── wrangler.jsonc             # Cloudflare Workers Assets 配置
├── docs/
│   └── lumenhub-readme-hero.svg
└── opendot-source/            # 完整 OpenDot 工程源码快照
    ├── web/                   # Web / PWA 客户端
    ├── electron/              # Electron Desktop Shell
    ├── container/             # Agent Runner / Docker 边界
    ├── src/                   # Backend 与运行时能力
    ├── apps/ / shared/        # 应用与共享协议
    ├── tests/ / docs/         # 测试与工程文档
    └── package.json           # 上游工程依赖与脚本
```

## 本地预览 LumenHub

无需安装前端依赖，直接运行静态服务器：

```bash
python3 -m http.server 8788 --directory public
```

打开：

- <http://localhost:8788/>
- <http://localhost:8788/mobile.html>

## 部署

### Cloudflare Pages / GitHub 自动部署

仓库根目录已经准备好 `public/` 输出目录。连接 GitHub 仓库后填写：

```text
Framework preset: None
Build command: 留空
Output directory: public
Production branch: main
```

### Cloudflare Worker

如果使用 Worker Assets 路线：

```bash
npx wrangler login
npx wrangler deploy
```

Worker 配置位于 [`wrangler.jsonc`](wrangler.jsonc)，自定义域名可以绑定到：

```text
lumenhub.treasuresyq.top
```

主域名 `treasuresyq.top` 不会被当前项目覆盖。

## OpenDot 源码快照说明

`opendot-source/` 是本地 `C:/Users/ASUS/Desktop/OpenDot/` 的工程快照，保留了完整目录结构和上游工程文档，包括：

- Web / PWA / Electron 多端产品结构；
- Backend、Workspace、Session、Memory、Skills、MCP 与渠道能力；
- Container Agent Runner 与 Docker 执行边界；
- 测试、设计规范、API 文档和安全说明。

为了保护公开仓库的可用性，快照没有包含：

- `.git/` 历史目录；
- `node_modules/`、`dist/`、`build/`、Electron release；
- 本地 `data/`、`logs/`、数据库和运行时会话；
- `.env`、密钥、证书和凭据文件。

源码快照内部的 `README.md`、`LICENSE` 和工程文档仍然按其上游语境保留。LumenHub 的品牌和行业改造只作用于根目录的演示站，不修改上游工程内部标识。

## 证据边界

| 结论 | 当前状态 |
| --- | --- |
| LumenHub 桌面端 / 移动端界面 | 已完成静态演示 |
| 演艺经纪业务数据与交互叙事 | 已完成演示改造 |
| `/mobile` 路由改写 | 已写入 Worker 配置 |
| JavaScript 语法检查 | 已通过 `node --check` |
| OpenDot 完整源码快照 | 已加入 `opendot-source/` |
| 真实艺人数据、真实商务系统接入 | 未接入，当前为演示数据 |
| 真实模型 API / API Key | 未放入前端，不在公开仓库中 |

## 版权与致谢

- LumenHub 的演示站品牌、数据模型、视觉配色和展示叙事：`TreasuresYQ`。
- `opendot-source/` 保留上游工程的 `LICENSE` 和相关归属说明；使用或二次分发时请同时遵守其中的许可证与第三方声明。
- OpenDesign 仅作为 README / 设计工作流参考，不代表本项目与其官方存在隶属关系。

## License

LumenHub 演示站的部署配置和展示代码随本仓库发布。OpenDot 源码快照的具体授权以 [`opendot-source/LICENSE`](opendot-source/LICENSE) 及其子目录中的许可证文件为准。

---

<p align="center">
  Built for clearer booking conversations · <strong>TreasuresYQ</strong>
</p>
