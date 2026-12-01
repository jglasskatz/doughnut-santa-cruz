# Adapting This Repo for Your City or Region

Every key inside `const JURISDICTIONS` in [`docs/data.js`](data.js) automatically creates a tab in the web header and a column in the [Data Gap Analysis](research.html) report. You can replace the Santa Cruz baseline jurisdictions with your own community, or add additional jurisdictions alongside them.

## Recommended Workflow

### Option A: Use Your AI Assistant (Claude Code, Codex, Cursor, Gemini)
1. Fork this repository on GitHub and open it in your AI coding assistant.
2. Tell it:
   > Read `.claude/skills/doughnut-research/SKILL.md` and research all 21 Doughnut Economics dimensions for **[Your City / County / Region]**. Update `docs/data.js`, save primary source screenshots in `docs/img/`, and validate with `node scripts/validate-data.mjs`.
3. Follow [the research skill](../.claude/skills/doughnut-research/SKILL.md) and review the sources before publishing.

### Option B: Edit `docs/data.js` Manually
Each jurisdiction object has:

- `name`: Display name (e.g., `"City of Portland"`)
- `population`: Formatted population string (e.g., `"~630,000 (2023)"`)
- `description`: 1–2 sentence regional overview
- `social`: Array of 12 objects (`food`, `health`, `education`, `income & work`, `water & sanitation`, `energy`, `networks`, `housing`, `gender equality`, `social equity`, `political voice`, `peace & justice`)
- `ecological`: Array of 9–10 objects (`climate change`, `ocean acidification`, `chemical pollution`, `nitrogen & phosphorus loading`, `freshwater withdrawals`, `land conversion`, `biodiversity loss`, `air pollution`, `ozone layer depletion`, plus optional `solid waste` or `extreme heat`)

Each indicator object uses:
- `level`: Number `-100` to `150` (`<= 0` thriving, `1..50` needs attention, `51..100` critical, `101..150` severe), or `"NaN"` when no credible data exists
- `indicator`, `value`, `year`, `target`, `context`, `source`, `sourceUrl`
- `screenshot`: `"img/<file>.png"` (stored inside `docs/img/`) or `null`
- `actions`: Array of concrete local steps residents can take

## Validate & Publish
1. Validate structure, URLs, and screenshots:
   ```bash
   node scripts/validate-data.mjs
   ```
2. Preview locally:
   ```bash
   python3 -m http.server 8000 --directory docs
   ```
3. Push to GitHub, enable **GitHub Pages** (`Settings -> Pages -> /docs`), and submit your repo link at **[deep-fryer.microgridme.xyz/start](https://deep-fryer.microgridme.xyz/start)** if you want it featured in the community gallery.
