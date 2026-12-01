# Doughnut Economics Portrait Template — AI Assistant Guide

When working in this repository to build, update, or verify a Doughnut Economics city, county, state, or regional portrait, **always read and follow [`.claude/skills/doughnut-research/SKILL.md`](.claude/skills/doughnut-research/SKILL.md)** and its reference files before writing data.

## Core Contract (`docs/data.js`)

1. All portrait data lives in `docs/data.js` inside `const JURISDICTIONS = { ... };`.
2. **Never add `import` / `export` / `require` syntax to `docs/data.js`** — it is loaded directly by `docs/index.html` and `docs/research.html` in the browser and imported via JS sandbox evaluation.
3. The header switcher, page title, keyboard shortcuts (`1`–`9`), and Data Gap Analysis dynamically adapt to whatever keys exist in `JURISDICTIONS`.
4. Screenshots live under `docs/img/` and are referenced relative to `docs/` (e.g., `"img/my_city_climate.png"`).

## Non-Negotiable Research Standards

- **Source hierarchy:** Exhaust Tier 1 (city/county plans, CCRs, GHG inventories, elections registrars) → Tier 2 (US Census ACS, BLS, HUD, EPA, CDC, state agencies) → Tier 3 (Feeding America, County Health Rankings, university labs). Reject secondary aggregators (DataUSA, Statista, NeighborhoodScout, Niche, WorldPopulationReview) and third-party Doughnut summaries.
- **Direct primary links:** Point `sourceUrl` to the specific report, PDF, or statistical table — avoid bare homepages.
- **Honest data gaps (`"NaN"`):** Never fabricate, guess, or silently substitute a county/state figure for a missing city figure. Set `level: "NaN"`, `year: null`, explain what regional data exists in `context`, and list what you searched.
- **Verified math & scoring:** Use `-100..150` `level` scoring per `.claude/skills/doughnut-research/references/framework-and-thresholds.md` (`<= 0` inside Safe & Just Space, `+` = shortfall/overshoot). Confirm numerator and denominator share the same boundary, year, and universe.
- **Grounded local actions:** Only include real, active local programs, agencies, or civic pathways verified from primary sources.

## Validation Before Finishing

Always run:

```bash
node scripts/validate-data.mjs
```

And preview locally:

```bash
python3 -m http.server 8000 --directory docs
```

Inspect `http://localhost:8000` and `http://localhost:8000/research.html` to verify clean rendering and zero console errors.
