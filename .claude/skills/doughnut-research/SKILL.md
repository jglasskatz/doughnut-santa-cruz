---
name: doughnut-research
description: Research, score, verify, and publish a reproducible Doughnut Economics city, county, state, or regional portrait in docs/data.js with primary source screenshots and clean data-gap documentation.
---

# Doughnut Portrait Research Skill

Use this skill when building or updating a Doughnut Economics portrait in a fork of `jglasskatz/doughnut-santa-cruz` so anyone with an AI assistant (Claude Code, Codex, Cursor, Gemini, etc.) can produce an auditable, high-credibility portrait ready for GitHub Pages and optional community hosting at `https://deep-fryer.microgridme.xyz/start`.

Read [framework-and-thresholds.md](references/framework-and-thresholds.md) and [source-evaluation-and-qa.md](references/source-evaluation-and-qa.md) before starting dimension research.

---

## Core Principles

1. **Four-Lens City Portrait (DEAL):** Balance local wellbeing and global responsibility across two rings:
   - **Social Foundation (inner ring, 12 dimensions):** Food, Health, Education, Income & Work, Water & Sanitation, Energy, Networks, Housing, Gender Equality, Social Equity, Political Voice, Peace & Justice.
   - **Ecological Ceiling (outer ring, 9 planetary boundaries):** Climate Change, Ocean Acidification, Chemical Pollution, Nitrogen & Phosphorus Loading, Freshwater Withdrawals, Land Conversion, Biodiversity Loss, Air Pollution, and Ozone Layer Depletion *(or Extreme Heat when adapting for urban heat portraits — keep canonical dimension names consistent across jurisdictions)*.
2. **One strong primary indicator beats three weak ones.** Prefer the indicator your jurisdiction tracks in its own adopted plans (Climate Action Plan, Housing Element, Consumer Confidence Report, General Plan).
3. **Exhaust source tiers in order:**
   - **Tier 1:** Official municipal/county/regional agency publications, CCRs, GHG inventories, elections offices, police/CA DOJ portals.
   - **Tier 2:** State & federal statistical agencies (US Census / ACS 5-year & 1-year tables, BLS LAUS, HUD CHAS & PIT, EPA TRI / AQS / SDWIS, CDC PLACES, USGS, NOAA, state education/environment agencies).
   - **Tier 3:** Established peer-reviewed research or public-interest nonprofits using transparent primary datasets (e.g., Feeding America *Map the Meal Gap*, County Health Rankings, university watershed labs).
   - Never cite secondary aggregators (DataUSA, Statista, NeighborhoodScout, Niche, WorldPopulationReview) when Tier 1–3 sources exist.
4. **Honest data gaps (`"NaN"`) are first-class findings.** Cities often lack city-scale measurements for planetary boundaries like ocean acidification or groundwater nitrogen loading. Never extrapolate, guess, or hide a mismatch behind a fake number — set `level: "NaN"`, `value: "No city-level measurement available"`, `year: null`, and explain in `context` what exists regionally and what you searched.
5. **Every claim needs an auditable source URL and (where possible) visual evidence in `docs/img/`.**

---

## Step-by-Step Workflow

### Phase 0: Region Context Brief (`docs/region-context.md`)

Before querying individual indicators, spend 4–6 targeted searches mapping the target geography:

1. **Exact boundaries & statistical IDs:** City vs. county vs. CDP vs. metro area, Census FIPS code, population + base year, special districts (water utility, air basin, school district, transit/energy CCA).
2. **Adopted plans & portals:** Municipal Climate Action Plan / Sustainability Plan, Housing Element, Annual Water Quality Report (Consumer Confidence Report), county/state open data portals.
3. **Discrepancy hazards:** Boundaries that overlap awkwardly (e.g., unincorporated CDP vs. city limits, university campus population inside a small city, regional water agency spanning multiple counties).

Save a concise 1-page summary to `docs/region-context.md`.

### Phase 1: Research All 21 Dimensions

Research systematically (social 12, then ecological 9). For every dimension:

1. Pick the best indicator from [framework-and-thresholds.md](references/framework-and-thresholds.md) or the jurisdiction's adopted plan.
2. Exhaust Tier 1 → Tier 2 → Tier 3 sources within the **recency window** (ideally last **5 years**, never older than 7 years unless clearly noted as the latest official GHG inventory cycle).
3. Verify the **geographic scale** matches the jurisdiction (`city`, `county`, `state`, or `region`). If only county/state data exists for an indicator on a city ring, either mark `"NaN"` at city scale with the regional metric documented in `context`, or state the exact proxy scale clearly in `value` and `context` — never silently pass county numbers off as city measurements.
4. **Compute ratios transparently when only raw counts exist:**
   - Check that **numerator and denominator share the same year, boundary, and universe** (e.g., ACS rent-burdened brackets divided by *occupied renter units excluding not-computed*, or city GHG MT CO2e divided by Census population for that inventory year).
   - Double-check arithmetic before writing `level`!
5. **Score `level` on the `-100..150` scale** using the exact threshold formula in [framework-and-thresholds.md](references/framework-and-thresholds.md):
   - `-100` to `0`: **Safe & Just Space / Thriving** (`0` = right on the target/boundary; `-50` to `-100` = comfortably inside safe zone)
   - `1` to `50`: **Needs attention** (moderate shortfall/overshoot)
   - `51` to `100`: **Critical** (major shortfall/overshoot)
   - `101` to `150`: **Severe** (extreme overshoot/shortfall, clamped at `150`)
   - `"NaN"`: **Unknown / Data gap**
6. **Capture source screenshots in `docs/img/`:** Save PNG screenshots/cropped tables or PDF page renders of key primary sources (e.g., `docs/img/<jurisdiction>_<dimension>.png`) and reference them as `"img/<filename>.png"` in `screenshot` (or `null` if unavailable).
7. **Write grounded `context` and local `actions`:**
   - `context`: 2–4 crisp sentences with exact numbers, year, numerator/denominator or equity breakdown if available, and trend direction.
   - `actions`: 2–4 concrete, verified local actions residents or civic groups can actually take (real local transit agencies, utility electrification rebates, tenant unions, watershed stewards, voter registration — never invent organizations, programs, or URLs).

### Phase 2: Update `docs/data.js` (Strict Contract)

`docs/data.js` powers both the static GitHub Pages app (`docs/index.html`, `docs/research.html`) AND `deep-fryer`'s community repository importer. It MUST remain valid browser JavaScript declaring a top-level `const JURISDICTIONS = { ... };` with **no ES module `export`/`import` syntax, no `require()`, and no network calls**.

Schema per jurisdiction key (e.g. `"my_city"`):

```js
const JURISDICTIONS = {
  "my_city": {
    name: "City of Example",
    population: "~120,000 (2023)",
    description: "Short 1-2 sentence geographic and economic snapshot.",
    ecological: [
      {
        name: "climate change", // lowercase canonical name (social or ecological)
        level: 42,              // integer -100..150 or string "NaN"
        indicator: "Per capita community GHG emissions",
        value: "4.6 MT CO2e/person",
        year: 2022,             // integer year or null if data gap
        target: "≤ 2.5 MT CO2e/person (science-aligned 2030 target)",
        context: "Down from 5.8 MT CO2e/person in 2015 (total 552,000 MT CO2e / 120,000 residents). On-road transport is 54% of emissions.",
        source: "City of Example 2022 GHG Inventory",
        sourceUrl: "https://example.gov/climate/ghg-inventory-2022.pdf",
        screenshot: "img/my_city_climate.png", // relative to docs/, or null
        actions: [
          "Shift short trips to regional transit or bike corridors",
          "Apply for heat-pump water heater rebates via municipal utility"
        ]
      }
      // ... all 9 ecological boundaries
    ],
    social: [
      // ... all 12 social foundation dimensions with same fields
    ]
  }
};
```

> Do NOT replace or corrupt other jurisdictions you want to keep in a multi-jurisdiction portrait, OR replace `city_santa_cruz` / `santa_cruz_county` / `watsonville` cleanly when adapting your fork to your own region! `docs/index.html` automatically builds the switcher tabs directly from `JURISDICTIONS`.

### Phase 3: Independent Verification & QA Gate

Before considering your portrait complete:

1. Run the built-in validator from repo root:
   ```bash
   node scripts/validate-data.mjs
   ```
   Confirm zero schema errors, valid `new Function(...)` evaluation, every dimension present, valid URLs, valid local `docs/img/` screenshot paths, and check the completeness summary.
2. Perform an **adversarial verification check** against [source-evaluation-and-qa.md](references/source-evaluation-and-qa.md):
   - Spot-check 100% of numeric values against your retrieved primary sources (catch transposed digits, stale years, or mismatched boundaries).
   - Verify `level` signs match direction (`-` inside safe zone, `+` shortfall/overshoot).
   - Preview locally with `python3 -m http.server 8000 --directory docs`, open `http://localhost:8000` and `http://localhost:8000/research.html`, click wedges, switch jurisdictions, and check the browser console has zero errors.
3. Push to GitHub, enable **GitHub Pages** (`Settings -> Pages -> Branch: main /docs`), and optionally submit your repository URL at `https://deep-fryer.microgridme.xyz/start` to share it in the public directory.
