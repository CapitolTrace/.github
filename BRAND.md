# Capitol Trace — Brand & Facts

Canonical source of truth for names, numbers, and positioning across **every** Capitol Trace
surface: repo READMEs, the org profile, npm packages, and the Notion docs site
(notion.capitoltrace.com).

> **Rule:** when a number or claim changes, change it **here first**, then propagate.
> Public surfaces should cite or be regenerated from this file — never hand-typed independently.
> (That's how they drifted: org profile said "15 edge functions / 25+ sources", Notion said
> "21+ sources", the repo said "27+" — three numbers for the same facts.)

_Last verified: 2026-07-19._

---

## Wordmark & naming

- **Product name:** **Capitol Trace** — two words, in all prose and headings.
  `CapitolTrace` (one word) is **only** the GitHub org handle, the npm scope (`@capitoltrace`),
  and inside the domain `capitoltrace.com`.
- **Repo / package family convention:**
  | Kind | Pattern | Examples |
  |---|---|---|
  | Core product | `capitoltrace` | `capitoltrace` |
  | Open-source library | `<name>` → npm `@capitoltrace/<name>` | `congress-api`, `govwatch` |
  | Companion tooling | `<base>-action`, `<base>-status` | `govwatch-action`, `govwatch-status` |
  | Sister product | standalone name + network tag | VoterReady |
- **Network tagline (use verbatim on sister/companion repos):**
  _"Part of the Capitol Trace civic data network."_

---

## Positioning

- **One-liner (canonical):** Civic intelligence infrastructure for a transparent democracy.
- **Tagline:** Every vote. Every dollar. Every trade. One platform.
- **Ethos line:** _We don't tell you who to vote for. We show you the record. You decide what it means._
- **Elevator:** Capitol Trace aggregates 27+ public government data sources into connected,
  searchable intelligence — votes, campaign finance, lobbying, stock trades, bills, and
  national-security feeds — free for every citizen, journalist, and researcher.
- **Voice:** Nonpartisan. Receipts, not vibes. A public-record machine with a better front end —
  **not** a partisan scorecard, **not** a data broker.

---

## The numbers (verified 2026-07-19)

| Fact | Public copy | Exact / as-of | Source of truth |
|---|---|---|---|
| Public data sources | **27+** | 27+ | `docs/DATA_SOURCES.md` *(to build — enumerate & confirm)* |
| Member profiles | **541** | 541 full roster · 537 sitting as of 2026-07-29 | `members_cache` table |
| Data sections per dossier | **17** | 17 | dossier spec |
| Congressional stock trades | **100,000+** | 103,474 rows as of 2026-07-29 | `stock_trades` table |
| Edge functions (deployed) | **60+** | **68 ACTIVE** | Supabase `nktpwtdoeiqxkczdkfsb` |
| Pages / routes | **95+ pages** | 112 routes in `src/App.jsx` | `src/App.jsx` |
| Public API endpoints | **12** | 12 live (+15 planned) | `api-gateway` |
| MCP tools | **12** | 12 | mcp-server |
| Automated tests | **1,900+** | ~1,940 unit + 128 E2E (Apr) | CI *(wire to live count)* |
| Checkly health checks | **31** | 31, every 15 min | Checkly |
| NatSec countries monitored | **187** | 187 | NatSec dashboard |
| govwatch APIs monitored | **17** | 17 | `govwatch` service registry |

**Footnotes**
- Member profiles: **541** = 435 voting House + 6 non-voting delegates + 100 senators. The old
  "538" was the electoral-college number — it never matched any roster. Use **535** only for
  voting-members-of-Congress contexts. Sitting count dips with vacancies (537 on 2026-07-29:
  4 vacant House seats). `members_cache` prunes departures as of capitoltrace#1169.
- Stock trades: verify with an **exact** count (`count=exact` / `SELECT count(*)`). Studio's
  table-view estimate lags on this upsert-heavy table — a 2026-07-29 audit read 6,654 from the
  estimate while the real count was 103,474.
- Edge functions: 68 ACTIVE include 1 VoterReady function (`vr-sync-fec`) sharing the project;
  ~67 are Capitol Trace. Use "60+" in marketing to stay safe against churn.
- Tests: last explicit figures were 1,940 unit + 128 E2E (April). "1,900+" is the safe public
  number until CI stamping lands (see Automation).
- govwatch monitors **17** APIs — **not** "14+" (govwatch-action) or "20+" (old org profile).

---

## API pricing (verified 2026-07-19 · capitoltrace.com/api)

| Tier | Price | Limit |
|---|---|---|
| Free | $0/mo | 100 req/day |
| Starter | $9/mo | 1,000 req/day |
| Researcher | $29/mo | 5,000 req/day + CSV exports |
| Widget | $49/mo | 10,000 req/day |
| Pro | $79/mo | 25,000 req/day + webhooks |
| Newsroom | $299/mo | 100,000 req/day + SLA |

The live site is the source of truth for tier names and limits. An older
Starter / Pro / Widget / Researcher / **Enterprise** scheme (different limits at
each price) lingered in the Notion docs — corrected 2026-07-19. Don't reintroduce it.

---

## Repositories

| Repo | Visibility | What it is | Status |
|---|---|---|---|
| `capitoltrace` | private | Monorepo — React frontend + Supabase (68 edge fns), 95+ pages | Live |
| `capitoltrace-ui` | public | Curated open-source React components / UI showcase | Public showcase |
| `congress-api` | public | `@capitoltrace/congress-api` — typed Congress.gov client | v0.2.0 · npm |
| `govwatch` | public | `@capitoltrace/govwatch` — gov-API health monitor (CLI + lib), 17 APIs | v0.1.0 · npm |
| `govwatch-action` | public | govwatch packaged as a GitHub Action | v1 |
| `govwatch-status` | public | status.capitoltrace.com — live status page | Live |
| `voterready` | private | Sister product — 2026 midterm tracker. React 19 + Vite + Supabase on Cloudflare Workers | Live · voterready.com |
| `capitoltrace-labs` | private | Research surface — NL query over civic data (BigQuery + Vertex AI Gemini) | Beta · **status TBD** |
| `.github` | public | Org profile + shared brand config (this file) | — |

---

## Domains

| Domain | Purpose |
|---|---|
| capitoltrace.com | Platform |
| status.capitoltrace.com | govwatch live status |
| notion.capitoltrace.com | Public docs |
| voterready.com | Sister product |

---

## Automation (to build — so this never drifts again)

A CI job reads live counts and stamps public surfaces from this file:
- edge functions → Supabase API
- routes → count in `src/App.jsx`
- tests → Vitest/Playwright run output
- data sources → `docs/DATA_SOURCES.md`

Targets: org profile `By the numbers` table, README badges. Fails the build (or opens a PR)
when a hand-written number diverges from the computed one.

---

## Org

Developed by **JSW Legacy Ventures LLC** (Saint Clair, Michigan). · support@capitoltrace.com
