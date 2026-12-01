# Canonical 21 Dimensions, Thresholds & Scoring

Use this reference so dimensions, targets, units, and `level` scores stay comparable across cities and regions. If your city's adopted plan sets an official target (e.g., an adopted 2030 climate target), you may use it and cite the plan in `target` + `context`.

---

## Level Scoring Formula (`-100..150`)

All wedges in `docs/data.js` use a unified distance-from-boundary percentage:

- `level <= 0` → Inside the Safe & Just Space (thriving; `-100` = completely solved / maximum thriving)
- `level = 0` → Right on the boundary / target
- `1..50` → Moderate shortfall or overshoot (`Needs attention`)
- `51..100` → Major shortfall or overshoot (`Critical`)
- `101..150` → Severe shortfall or overshoot (`Severe`, clamped at `150`)
- `"NaN"` → Honest data gap (renders gray)

**Equations:**

- **`higher_is_better`** (e.g., life expectancy, graduation rate, voter turnout, protected land):
  $$\text{level} = \text{round}\left(\frac{\text{target} - \text{value}}{\text{scale}} \times 100\right)$$
- **`lower_is_better`** (e.g., poverty rate, GHG/capita, rent burden, PM2.5):
  $$\text{level} = \text{round}\left(\frac{\text{value} - \text{target}}{\text{scale}} \times 100\right)$$
- Clamp numeric results to `[-100, 150]`.
- When no `scale` override is listed below, `scale = |target|`.

---

## Social Foundation (Inner Ring — 12 Dimensions)

| # | `name` (lowercase in `data.js`) | Preferred Indicator | Unit | Target | Direction | Scale | Threshold Rationale |
|---|---|---|---|---|---|---|---|
| 1 | `food` | Food-insecure households / population | `%` | `5` | `lower_is_better` | `5` | Below 5% household food insecurity (SDG 2 near-zero hunger) |
| 2 | `health` | Residents without health insurance *(or life expectancy at birth)* | `%` *(or `years`)* | `5` *(or `80`)* | `lower_is_better` *(or `higher`)* | `5` *(or `15`)* | Near-universal coverage (<5% uninsured) / OECD 80-year expectancy baseline |
| 3 | `education` | High school graduation or 25+ attainment rate | `%` | `95` | `higher_is_better` | `95` | Universal secondary completion target |
| 4 | `income & work` | Residents below poverty line *(paired with unemployment in context)* | `%` | `8` | `lower_is_better` | `8` | Single-digit income poverty baseline alongside <4% unemployment |
| 5 | `water & sanitation` | Population served by compliant drinking water systems | `%` | `100` | `higher_is_better` | `10` | Universal safe drinking water (100% MCL compliance) |
| 6 | `energy` | Average household energy burden (% income on utilities) *(or clean power %)* | `%` | `6` | `lower_is_better` | `6` | Standard ACEEE affordability ceiling (≤6% household income on home energy) |
| 7 | `networks` | Households with wired broadband Internet subscription | `%` | `95` | `higher_is_better` | `20` | Near-universal digital & civic infrastructure access |
| 8 | `housing` | Renter households paying >30% income on rent *(note homelessness per 10k in context)* | `%` | `30` | `lower_is_better` | `30` | ≤30% of renters cost-burdened (HUD threshold benchmark) |
| 9 | `gender equality` | Female-to-male median full-time earnings ratio | `%` | `95` | `higher_is_better` | `25` | Within 5% of earnings parity |
| 10 | `social equity` | Household income Gini index *(plus racial/income gap breakdown in context)* | `index (0–1)` | `0.40` | `lower_is_better` | `0.15` | UN-Habitat 0.40 alert threshold for excessive urban inequality |
| 11 | `political voice` | Registered-voter or citizen voting-age turnout (most recent major election) | `%` | `70` | `higher_is_better` | `30` | High democratic participation benchmark |
| 12 | `peace & justice` | Violent crimes reported per 1,000 residents | `per 1,000` | `4.0` | `lower_is_better` | `4.0` | At or below ~4.0 per 1,000 safe-city baseline |

---

## Ecological Ceiling (Outer Ring — 9 Planetary Boundaries)

| # | `name` (lowercase in `data.js`) | Preferred Indicator | Unit | Target | Direction | Scale | Threshold Rationale |
|---|---|---|---|---|---|---|---|
| 1 | `climate change` | Community GHG emissions per capita *(note city net-zero target in context)* | `tCO2e / person / yr` | `2.5` | `lower_is_better` | `2.5` | Paris 1.5°C per-capita fairness budget (~2.5 tCO2e/person/yr by 2030) |
| 2 | `ocean acidification` | Coastal surface aragonite saturation state (Ω) or regional marine pH status | `Ω` or regional gap | `3.0` | `higher_is_better` | `1.5` | Healthy carbonate marine habitat (`Ω ≥ 3.0`); typically regional / `"NaN"` at city scale |
| 3 | `chemical pollution` | Toxic chemical releases per capita (EPA TRI) or county pesticide intensity | `lbs / person / yr` | `1.0` | `lower_is_better` | `2.0` | Minimal hazardous industrial/agricultural chemical loading |
| 4 | `nitrogen & phosphorus loading` | Drinking/groundwater wells above nitrate MCL (10 mg/L) or mean nitrate-N | `mg/L` | `5.0` | `lower_is_better` | `5.0` | Precautionary half-MCL groundwater protection threshold (5 mg/L NO3-N) |
| 5 | `freshwater withdrawals` | Residential water use per capita per day *(or % safe yield withdrawn)* | `gal / person / day` | `55` | `lower_is_better` | `45` | Conservation indoor/outdoor efficiency standard (55 gpcd) |
| 6 | `land conversion` | Net annual loss of natural/agricultural land or impervious/canopy balance | `%` | `0.5` | `lower_is_better` | `2.0` | Near-zero net conversion of natural habitat |
| 7 | `biodiversity loss` | Land permanently protected for conservation (`30×30` alignment) | `%` | `30` | `higher_is_better` | `30` | Kunming-Montreal 30% protected land & waters target |
| 8 | `air pollution` | Annual mean PM2.5 concentration | `µg/m³` | `5.0` | `lower_is_better` | `5.0` | WHO Global Air Quality Guideline (5 µg/m³ annual mean PM2.5) |
| 9 | `ozone layer depletion` | Urban extreme-heat exposure or ODS phase-out status *(adapt locally or keep `"NaN"` if strictly global)* | `%` or regional status | `0` | `lower_is_better` | `100` | Montreal Protocol has phased out ~99% of local ODS; some regions pair or swap in **Extreme Heat** (% residents in high Heat Vulnerability Index tracts) when tracking local heat stress |

> **Example calculation (`climate change`):**
> City reports `4.22 MT CO2e/person` (`year: 2019`), target = `2.5`, scale = `2.5`, direction = `lower_is_better`:
> `(4.22 - 2.5) / 2.5 * 100 = 68.8 → level: 69` (or `50` if rounded/assessed against a `2.8` regional path; always state exact target and formula cleanly!).
