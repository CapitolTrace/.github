<p align="center">
  <img src="https://capitoltrace.com/og-default.jpg" alt="Capitol Trace" width="600" />
</p>

<h1 align="center">🏛️ Capitol Trace</h1>

<p align="center">
  <strong>Civic intelligence infrastructure for a transparent democracy.</strong><br/>
  <em>Every vote. Every dollar. Every trade. One platform.</em>
</p>

<p align="center">
  <a href="https://capitoltrace.com"><img src="https://img.shields.io/badge/🌐_Live_Platform-capitoltrace.com-blue?style=for-the-badge" alt="Live Platform" /></a>
  <a href="https://voterready.com"><img src="https://img.shields.io/badge/🗳️_VoterReady-2026_Midterms-e11d48?style=for-the-badge" alt="VoterReady" /></a>
  <a href="https://capitoltrace.com/api"><img src="https://img.shields.io/badge/⚡_Public_API-12_Endpoints-brightgreen?style=for-the-badge" alt="Public API" /></a>
  <a href="https://status.capitoltrace.com"><img src="https://img.shields.io/badge/📊_Status-live-14b8a6?style=for-the-badge" alt="Status" /></a>
  <a href="https://x.com/CapitolTrace"><img src="https://img.shields.io/badge/𝕏-@CapitolTrace-111827?style=for-the-badge" alt="Follow on X" /></a>
</p>

---

### 🔍 What we build

Capitol Trace aggregates **27+ public government data sources** into connected, searchable intelligence that any citizen, journalist, or researcher can use — **completely free**. We track the current congressional roster — how they vote, who funds them, what they trade, who lobbies them — and surface patterns that no single database reveals.

> *We don't tell you who to vote for. We show you the record. You decide what it means.*

---

### 🗳️ One dataset, two jobs

**Capitol Trace is the record** — accountability intelligence on everyone already in power.
**[VoterReady](https://voterready.com) is the moment** — the live sprint to November 3rd: 2026 midterm battlegrounds, outside spending, and key election dates, broadcasting **24/7 on [YouTube](https://youtube.com/@VoterReady)** in on-air mode.

Same civic data backbone, two front doors. *Part of the Capitol Trace civic data network.*

---

### 📊 By the numbers

<table>
<tr><td>📡</td><td><strong>27+ data sources</strong></td><td>Congress.gov, FEC, Senate LDA, CISA, ACLED, GDELT, Census, BLS, and more</td></tr>
<tr><td>👥</td><td><strong>541 member profiles</strong></td><td>Every member of Congress — voting and delegate — with 17 data sections per dossier</td></tr>
<tr><td>📈</td><td><strong>100,000+ stock trades</strong></td><td>Congressional trading monitor with STOCK Act compliance scoring</td></tr>
<tr><td>🌍</td><td><strong>187 countries monitored</strong></td><td>Real-time NatSec dashboard with 7 intelligence feeds</td></tr>
<tr><td>⚙️</td><td><strong>60+ edge functions</strong></td><td>Serverless data pipelines feeding a 12-endpoint public API</td></tr>
<tr><td>🤖</td><td><strong>12 MCP tools</strong></td><td>AI-native access for Claude, GPT, and Gemini</td></tr>
<tr><td>🧪</td><td><strong>1,900+ tests</strong></td><td>Unit + E2E + 31 Checkly health checks running every 15 minutes</td></tr>
<tr><td>🖥️</td><td><strong>95+ pages</strong></td><td>541 dossiers, Money Map, NatSec, Signal Intelligence, and developer tools</td></tr>
</table>

---

### 🤖 For developers & AI assistants

One normalized civic dataset, three doors in:

- **REST API** — 12 live endpoints (members, votes, donors, trades, ideology, lobbying, bills, signals, and more). Free tier: 100 requests/day, key in seconds at [capitoltrace.com/api](https://capitoltrace.com/api).
- **MCP Server** — [`@capitoltrace/mcp-server`](https://www.npmjs.com/package/@capitoltrace/mcp-server): 12 tools that let Claude, GPT, and Gemini query the record directly.
- **Open-source toolkit** — `npx @capitoltrace/govwatch check` tells you which of 17 government APIs are up right now; [`@capitoltrace/congress-api`](https://www.npmjs.com/package/@capitoltrace/congress-api) is a typed, zero-dependency Congress.gov client.

### 📰 For newsrooms & researchers

Covering the 2026 midterms? The data behind Capitol Trace — trades, money, votes, lobbying — is available free for journalists and academics, with [Researcher and Newsroom tiers](https://capitoltrace.com/api) (CSV exports, webhooks, SLA) when you need volume. Working on a story, a paper, or funding civic infrastructure: **support@capitoltrace.com**.

---

### 🏗️ Repositories

| | Repo | Description |
|:--|:-----|:------------|
| 🏛️ | **[capitoltrace](https://github.com/CapitolTrace/capitoltrace)** | The platform — React frontend, Supabase backend, 60+ edge functions, 95+ pages *(private)* |
| 🗳️ | **voterready** | Sister product — 2026 midterm tracker, live at [voterready.com](https://voterready.com) *(private)* |
| 🖥️ | **[capitoltrace-ui](https://github.com/CapitolTrace/capitoltrace-ui)** | Open UI & design reference — curated React components and the design language behind the platform |
| 📦 | **[congress-api](https://github.com/CapitolTrace/congress-api)** | TypeScript client for the Congress.gov API — typed, auto-paginated, zero deps · `@capitoltrace/congress-api` |
| 🔍 | **[govwatch](https://github.com/CapitolTrace/govwatch)** | Health monitor for 17 government APIs — CLI + library · `@capitoltrace/govwatch` |
| 🛠️ | **[govwatch-action](https://github.com/CapitolTrace/govwatch-action)** | govwatch as a GitHub Action — fail CI fast when an upstream API is down |
| 📊 | **[govwatch-status](https://github.com/CapitolTrace/govwatch-status)** | [status.capitoltrace.com](https://status.capitoltrace.com) — live public status page for 17 government APIs |
| 🧪 | **capitoltrace-labs** | Natural-language query over civic data — auth-gated research beta *(private)* |

---

### 🛠️ Tech stack

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Deno-000?style=flat-square&logo=deno&logoColor=white" alt="Deno" />
  <img src="https://img.shields.io/badge/Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare" />
  <img src="https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
  <img src="https://img.shields.io/badge/Sentry-362D59?style=flat-square&logo=sentry&logoColor=white" alt="Sentry" />
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white" alt="Playwright" />
  <img src="https://img.shields.io/badge/Gemini_AI-8E75B2?style=flat-square&logo=googlegemini&logoColor=white" alt="Gemini" />
  <img src="https://img.shields.io/badge/Claude_AI-D4A574?style=flat-square&logo=anthropic&logoColor=white" alt="Claude" />
</p>

---

### 🏢 Organization

Capitol Trace is developed by **JSW Legacy Ventures LLC** (Saint Clair, Michigan).

📬 **support@capitoltrace.com** · 🌐 **[capitoltrace.com](https://capitoltrace.com)** · 📊 **[status.capitoltrace.com](https://status.capitoltrace.com)**

<sub>Names and numbers on this page are governed by [BRAND.md](https://github.com/CapitolTrace/.github/blob/main/BRAND.md) + [facts.json](https://github.com/CapitolTrace/.github/blob/main/facts.json), and checked by [check-facts.mjs](https://github.com/CapitolTrace/.github/blob/main/check-facts.mjs).</sub>

<p align="center">
  <br/>
  <em>Democracy deserves transparency.</em>
</p>
