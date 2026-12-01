# Source Evaluation, Arithmetic Checks & QA Protocol

## 1. Source Priority & Disqualification Rules

Always exhaust **Tier 1 → Tier 2 → Tier 3** before accepting a lower tier, and record which source satisfies each indicator:

- **Tier 1 (Local/Regional Primary):** City/county adopted plans (CAP, General Plan, Housing Element), annual water quality CCRs, municipal utility & transit reports, county health departments, elections registrars, local air districts.
- **Tier 2 (State/Federal Statistical):** US Census Bureau (ACS 1-yr / 5-yr tables `B19083`, `B25070`, `S1701`, `S1501`, `S2701`, `S2801`), BLS LAUS, HUD CHAS & Continuum of Care PIT counts, EPA TRI / AQS / SDWIS, CDC PLACES, USGS, NOAA, state education/environment agencies.
- **Tier 3 (Research & Civic Nonprofits):** Feeding America (*Map the Meal Gap*), County Health Rankings, university watershed labs, regional conservation trusts citing primary data.

### Disqualifying Red Flags

Reject any source with these defects even if it shows up at the top of search results:

1. **Secondary aggregators / ranking sites:** Statista, DataUSA, NeighborhoodScout, Niche, WorldPopulationReview, BestPlaces, Wikipedia, or blog posts copying numbers without primary tables. Always click through to the `.gov`, `.edu`, or original agency PDF.
2. **Pre-existing Doughnut summaries without primary lookup:** Never copy numbers blindly from another Doughnut report without verifying the underlying primary source URL and year.
3. **Boundary mismatch:** Do not label county, metro (MSA), or school-district statistics as "City of X" without explicitly noting the boundary difference in `value` and `context` (or marking `"NaN"` at city level).
4. **Target/projection presented as measurement:** A "2030 goal of 2.5 MT CO2e" is a `target`, never an observed `value`.
5. **Broken or homepage-only `sourceUrl`:** Link to the exact report page, dataset table, or direct PDF URL (`https://...`), not `https://city.gov/`.

---

## 2. Derived Calculation & Universe Checklist

Whenever you compute a rate or per-capita metric from primary counts:

- [ ] **Same boundary:** Numerator geography equals denominator geography.
- [ ] **Same year (or nearest aligned Census estimate):** Document both years if numerator and population differ by 1 year.
- [ ] **Correct survey universe:**
  - *Rent burden:* `(30.0–34.9% + 35%+ brackets) / (Total occupied renter units − "Not computed")` from ACS `B25070`.
  - *Homelessness rate:* `PIT count / Total population × 10,000` (check whether CoC PIT is countywide vs. city-broken-out).
  - *Per-capita GHG:* `Total community MT CO2e / Inventory-year population` (watch units: MT vs. MMT vs. kg!).
  - *Food insecurity:* State clearly if rate comes from Feeding America / USDA county model vs. local survey.
- [ ] **Equity disaggregation noted:** Where disparity across race, income, neighborhood, or tenure exists in the primary report, include the key gap sentence in `context`.

---

## 3. Evidence Capture (`docs/img/`)

Visual evidence builds public trust and powers the slide-over inspection panel:

1. Take clean PNG screenshots of the exact table, chart, or PDF page section where the primary figure appears (avoid cookie banners or giant full-page blank captures).
2. Store files under `docs/img/` using lowercase snake-case names: `<jurisdiction_key>_<dimension_slug>.png`.
3. Set `screenshot: "img/<filename>.png"` in `docs/data.js` (note: **no leading `docs/`**, because `docs/` is the web root!). Set `screenshot: null` if no screenshot was captured yet.

---

## 4. Independent Adversarial Verification Pass

After writing `docs/data.js` and before publishing, audit every entry from scratch (or have a second agent pass inspect it):

1. Open `sourceUrl` and confirm the number in `value` and `year` actually appear on that page or PDF.
2. Re-calculate `level` from `value`, `target`, and the formula in `framework-and-thresholds.md` — check sign (`-` vs `+`).
3. Verify every `"NaN"` is truly missing at that geography/recency rather than skipped out of laziness.
4. Run `node scripts/validate-data.mjs` to catch syntax errors, non-numeric non-`"NaN"` levels, invalid years, missing fields, broken `docs/img/` references, or stale indicators (> 5 years old).
5. Launch a local static server and verify `index.html` and `research.html` render cleanly with zero console errors:
   ```bash
   python3 -m http.server 8000 --directory docs
   ```
