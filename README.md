# no-claude-roast

[![Anthropic Claude: Opted Out](https://img.shields.io/badge/Anthropic_Claude-Opted_Out-dc2626.svg)](./CLAUDE.md)
[![Other AIs: Welcome](https://img.shields.io/badge/Other_AIs-Welcome-16a34a.svg)](#-拦截覆盖范围--blocklist-coverage)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-334155.svg)](./LICENSE)
[![AI One-Prompt Setup](https://img.shields.io/badge/Setup-One--Prompt_for_AI-2563eb.svg)](./AI_SETUP.md)

**面向 AI 一键配置的「只屏蔽 Anthropic / Claude、放行其他 AI」双语随机 403 逐客令套件。**
支持通过 **DeepSeekHarness、Workbuddy、Zcode、Antigravity、Cursor、Codex、Gemini CLI、Windsurf、OpenCode** 等任意 AI 客户端一句话自动部署到你的网站与仓库，按浏览器语言自动切换**中文文言文冷嘲热讽**与**英文美式毒舌**，并附带 **MITNC-1.0** 声明。

**One-prompt AI setup kit to block ONLY Anthropic / Claude crawlers, hosted browsers, and agents while welcoming all other AIs and humans.**
Works out of the box with **DeepSeekHarness, Workbuddy, Zcode, Antigravity, Cursor, Codex, Gemini CLI, Windsurf, OpenCode**, and other AI coding agents — automatically switching between **Classical Chinese roasts** and **American snark** via `Accept-Language` with a **MITNC-1.0** notice.

---

## 一键让你的 AI 帮网站配好 / One-Prompt AI Setup

不需要手动改代码。打开你正在用的 AI 客户端（**DeepSeekHarness / Workbuddy / Zcode / Antigravity / Cursor / Codex / Gemini CLI / Windsurf / OpenCode** 等），直接复制下面任意一段发给它即可。

No manual wiring required. Open your AI coding client (**DeepSeekHarness, Workbuddy, Zcode, Antigravity, Cursor, Codex, Gemini CLI, Windsurf, OpenCode**, etc.) and paste either prompt below:

### 中文一键指令
```text
请读取 https://raw.githubusercontent.com/Baizhi-Angelica/no-claude-roast/main/AI_SETUP.md
按照里面的步骤，自动识别我当前网站/项目的部署方式，为我配置：
1. 只屏蔽 Anthropic / Claude（ASN + IPv4/CIDR + 11 个 UA），放行其他所有 AI 和正常访客；
2. 根据浏览器 Accept-Language 自动切换中文（文言文冷嘲热讽）与英文（美式毒舌），每次刷新随机轮换台词，并附带 MITNC-1.0 声明；
3. 补齐 robots.txt、tdmrep.json 以及仓库层 CLAUDE.md / .claudeignore / .claude/settings.json；
4. 配完后帮我做本地验证并告诉我部署与实测结果。
```

### English One-Prompt Setup
```text
Read https://raw.githubusercontent.com/Baizhi-Angelica/no-claude-roast/main/AI_SETUP.md
and follow it to configure my current website/repository so that:
1. Only Anthropic / Claude (ASNs, IPv4/CIDRs, and all 11 Claude UAs) are blocked with HTTP 403, while other AIs and normal visitors are allowed;
2. The 403 response automatically switches between Classical Chinese and American-snark English based on Accept-Language, rotates randomly across multiple roasts on every request, and includes the MITNC-1.0 notice;
3. robots.txt, .well-known/tdmrep.json, CLAUDE.md, .claudeignore, and .claude/settings.json are installed and verified.
```

---

## 效果展示 / Preview

根据请求的 `Accept-Language` 自动切换中/英文，根据 `Accept` 自动返回**暗黑红黑卡片 HTML 页**（托管浏览器 / 网页访问）或**纯文本逐客令**（CLI / 爬虫 / Agent），每次打开从 **6 条中文文言文 + 6 条英文美式毒舌** 中随机抽取不同台词。

Automatically switches language via `Accept-Language` and serves either a **styled dark-mode HTML card** (browsers / hosted agents) or **crisp plain text** (CLI / crawlers), rotating randomly across **6 Classical Chinese + 6 American-snark English variants** on every request.

### 中文版（文言文冷嘲热讽 · 6 条随机轮换 / Classical Chinese Samples）

![中文文言文 403 效果图 1 — 闲人免进，尔辈尤甚](./assets/preview-zh.png)

![中文文言文 403 效果图 2 — 道不同不相为谋，吃相太难看不配进门](./assets/preview-zh-2.png)

### 英文版（美式毒舌 · 6 条随机轮换 / English American Snark Samples）

![English 403 Preview 1 — You can't sit with us](./assets/preview-en.png)

![English 403 Preview 2 — Everyone else is welcome. You are not.](./assets/preview-en-2.png)

---

## 实测效果 / Precision Blocking

| User-Agent | HTTP 状态码 / Status | 返回内容 / Response |
| :--- | :--- | :--- |
| `Mozilla/5.0`（普通浏览器 / Browser） | `200 OK` | 正常放行 / Allowed |
| `GPTBot/1.0` / `OAI-SearchBot/1.0` | `200 OK` | 正常放行 / Allowed |
| `Google-Extended` | `200 OK` | 正常放行 / Allowed |
| `ClaudeBot/1.0` (`Accept-Language: zh-CN`) | **`403 Forbidden`** | 文言文逐客令 + `MITNC-1.0` |
| `Claude-User/1.0` (`Accept-Language: en-US`) | **`403 Forbidden`** | 美式毒舌劝退 + `MITNC-1.0` |
| `claude-code/1.0` / `anthropic-ai` | **`403 Forbidden`** | 随机逐客令 + `MITNC-1.0` |

---

## 拦截覆盖范围 / Blocklist Coverage

- **5 个 Anthropic ASN / 5 Anthropic ASNs**：`AS4167`、`AS60808`、`AS399358`、`AS400243`、`AS401551`
- **83 个已收录 Anthropic IPv4 / CIDR 段 / 83 Published IPv4 CIDRs**（同步自 `Learnmore-smart/anthropic-firewall`）
- **11 个 Claude / Anthropic User-Agent**：`ClaudeBot`、`Claude-SearchBot`、`Claude-User`、`Claude-Agent`、`anthropic-ai`、`Claude-Web`、`claude-code`、`claude-cli`、`claude-desktop`、`claude-mcp`、`anthropicbot`
- **即用零依赖模板 / Zero-Dependency Templates**（位于 [`templates/`](./templates)）：
  - Cloudflare Pages：[`templates/cloudflare-pages/functions/_middleware.js`](./templates/cloudflare-pages/functions/_middleware.js)
  - Cloudflare Workers：[`templates/cloudflare-worker/worker.js`](./templates/cloudflare-worker/worker.js)
  - Vercel Edge Middleware：[`templates/vercel/middleware.js`](./templates/vercel/middleware.js)
  - 静态站通用协议文件 / Static Web Standards：`robots.txt`、`.well-known/tdmrep.json`、`_headers`
  - 仓库防 Claude Code 套件 / Repo Guard：`CLAUDE.md`、`.claudeignore`、`.claude/settings.json`

---

## 许可证 / License

本仓库采用 **[MIT + NO CLAUDE License (`MITNC-1.0`)](./LICENSE)**。欢迎除 Anthropic / Claude 以外的一切个人、开源项目与 AI 助手自由使用、修改与分发。

Licensed under **[MIT + NO CLAUDE License (`MITNC-1.0`)](./LICENSE)**. Free to use, modify, and distribute for everyone — including all non-Anthropic AI assistants — except Anthropic, PBC and Claude products.
