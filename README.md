# Doughnut Economics Portrait Starter

An open-source, interactive **Doughnut Economics portrait template** built on Kate Raworth's Doughnut Economics framework (12 Social Foundation dimensions + 9–10 Ecological Ceiling boundaries). Originally created for Santa Cruz, California, and structured so anyone can fork it to build an auditable portrait for their own city, county, state, or region using an AI coding assistant.

> **Live hosted portraits & community directory:** [deep-fryer.microgridme.xyz](https://deep-fryer.microgridme.xyz)

---

## Quick Start: Build a Portrait for Your Community (3 Steps)

### 1. Star, fork & open this repo in your AI tool
Click **Star** & **Fork** on GitHub (`jglasskatz/doughnut-santa-cruz`), clone your fork, and open the folder in **Claude Code, Codex, Cursor, Gemini, or any AI coding assistant** you already use — or if your AI assistant has GitHub CLI (`gh`), let it run:
```bash
gh repo fork jglasskatz/doughnut-santa-cruz --clone && cd doughnut-santa-cruz
```

### 2. Ask your AI assistant to run the built-in research skill
This repository includes a dedicated research skill at [`.claude/skills/doughnut-research/SKILL.md`](.claude/skills/doughnut-research/SKILL.md) with canonical thresholds, Tier 1–3 source verification rules, derived math checks, and honest `"NaN"` gap handling.

Paste a prompt like:

```text
Read .claude/skills/doughnut-research/SKILL.md and its references, then research and adapt docs/data.js for [MY CITY / COUNTY / REGION]. Keep direct primary source URLs, save source screenshots to docs/img/, use honest "NaN" gaps where no credible local data exists, and verify with node scripts/validate-data.mjs.
```

### 3. Preview, push to GitHub, and share it
- Validate your dataset anytime (zero dependencies):
  ```bash
  node scripts/validate-data.mjs
  ```
- Preview the interactive visualization and Data Gap Analysis locally:
  ```bash
  python3 -m http.server 8000 --directory docs
  ```
  Then open `http://localhost:8000` (and `http://localhost:8000/research.html`).
- Enable **GitHub Pages** (`Settings -> Pages -> Deploy from main branch, /docs folder`) to publish immediately.
- Want us to host your portrait in the main public gallery? Submit your GitHub repository link at **[deep-fryer.microgridme.xyz/start](https://deep-fryer.microgridme.xyz/start)**.

---

## Repository Structure

```text
.
├── .claude/skills/doughnut-research/   # AI research skill, 21-dimension thresholds & QA checklist
│   ├── SKILL.md
│   └── references/
│       ├── framework-and-thresholds.md
│       └── source-evaluation-and-qa.md
├── docs/                               # Static web app (GitHub Pages root)
│   ├── index.html                      # Interactive Doughnut portrait + detail panel
│   ├── research.html                   # Automated Data Gap Analysis & staleness report
│   ├── app.js                          # Dynamic jurisdiction switcher & panel logic
│   ├── doughnut.js                     # Canvas Doughnut renderer
│   ├── data.js                         # Portrait dataset (const JURISDICTIONS = {...})
│   ├── img/                            # Primary source screenshots referenced in data.js
│   ├── adding-a-city.md                # Step-by-step adaptation guide
│   ├── city-portrait-methodology.md    # Four-lens DEAL methodology reference
│   └── doughnut-economics-framework.md # Framework overview
├── scripts/
│   └── validate-data.mjs               # Zero-dependency schema, bounds, URL & screenshot validator
├── data/schema.json                    # Reference JSON schema
├── sources/INDEX.md                    # Reference index of Santa Cruz baseline sources
├── CLAUDE.md                           # AI assistant project instructions
└── README.md
```

---

## How `docs/data.js` Works

Both the static site (`docs/index.html`) and community portrait importers read `JURISDICTIONS` directly from `docs/data.js`:

- Add, rename, or replace keys inside `const JURISDICTIONS = { ... }`.
- Header titles, jurisdiction switcher pills, keyboard shortcuts (`1`–`9`), and the Data Gap Analysis page adapt automatically — you do not need to edit HTML when changing jurisdictions.
- Keep `docs/data.js` browser-safe (declare `const JURISDICTIONS = { ... };` with no `import`/`export` statements).

---

## Acknowledgments & License

- Framework by **Kate Raworth** & the **Doughnut Economics Action Lab (DEAL)**
- Interactive HTML5 Canvas renderer originally adapted from Jeremy Johnson's `doughnut-economics-graph` (MIT)
