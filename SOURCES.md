# Sources (Milestone 1)

Every default in the app traces back to a row here. Status:
✅ found and cited · 🟡 partial / secondary source / needs a decision · ❌ not found yet

Values flagged `eu-fallback` are used for countries without their own figure.

## 1. Inflation ✅

| Value       | Applies to                | Source                                                                                                                               |
| ----------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 2.0% / year | all countries (euro area) | ECB monetary policy strategy, symmetric 2% medium-term target (2021 review, confirmed 2025). https://www.bis.org/review/r210722a.pdf |

## 2. Expected real returns (after inflation) per garden option ✅

| Option (plant)                              | Real / year | Source                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cash (seeds in a drawer)                    | −2.0%       | 0% nominal minus 2% inflation                                                                                                                                                                                                                                                                                                      |
| Savings account / term deposit (greenhouse) | −0.2%       | ECB MFI interest rate statistics, euro-area deposits ~1.81% nominal (Oct 2025). https://www.banque-france.fr/system/files/2025-12/Statistiques_relatives_taux_interet_banques_zone_euro_octobre_2025.pdf                                                                                                                           |
| Government bonds (hedge)                    | 1.7%        | UBS Global Investment Returns Yearbook 2025: world bonds, real, 1900–2024. https://www.jbs.cam.ac.uk/2025/report-stocks-have-far-outperformed-over-the-past-125-years/                                                                                                                                                             |
| Index fund or ETF (oak trees)               | 5.0%        | World equities 5.2% real (same Yearbook) minus 0.21% ETF ongoing cost (ESMA, _Costs and Performance of EU Retail Investment Products 2025_, MR-CP.14, equity UCITS 2024). https://www.esma.europa.eu/sites/default/files/2026-03/ESMA50-1949966494-4065_Market_Report_-_Costs_and_Performance_of_EU_Retail_Investment_Products.pdf |
| Actively managed fund (fruit bushes)        | 3.9%        | World equities 5.2% minus 1.28% active equity ongoing cost (ESMA 2025, MR-CP.14). Context: 10-year net returns 7.6% active vs 9.3% ETFs.                                                                                                                                                                                           |
| Sustainable fund or ETF (wildflowers)       | 5.0% 🟡     | Same as index; Morningstar (2020) finds no consistent long-run gap. https://global.morningstar.com/en-gb/sustainable-investing/do-sustainable-funds-beat-their-rivals                                                                                                                                                              |
| Single stocks (sunflowers)                  | 0.5% 🟡     | Typical stock ≈ T-bills: Bessembinder (2018, JFE). Never recommended. https://wpcarey.asu.edu/department-finance/faculty-research/do-stocks-outperform-treasury-bills                                                                                                                                                              |
| Crypto (mushrooms)                          | 0.0%        | No credible long-run estimate; labelled as such.                                                                                                                                                                                                                                                                                   |
| Life-insurance savings (vines)              | 0.6%        | ACPR, _Revalorisation 2025_ (Analyses et synthèses 180): French euro funds 2.63% net of fees, minus 2% inflation. https://acpr.banque-france.fr/system/files/2026-06/20260630_AS180_revalorisation_2025.pdf                                                                                                                        |
| Workplace pension (fruit orchard)           | 2.5%        | See 7b.                                                                                                                                                                                                                                                                                                                            |

## 3. Trading behaviour ✅

| Value                                                                                                                                                                                                                                                                                    | Source                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Twin overtrading drag: **0.94 pp / year** (reported net own-benchmark difference 0.078 pp monthly × 12 = 0.936 pp annually, rounded to 0.94. Subtracting separately rounded annual figures 2.65 and 1.72 gives 0.93. Extending US stock evidence to crypto is an unvalidated assumption) | Barber & Odean (2001), "Boys Will Be Boys", QJE 116(1). Men trade 45% more. https://faculty.haas.berkeley.edu/odean/papers/gender/BoysWillBeBoys.pdf |
| Context: women's returns 0.4 pp / year higher (5.2M accounts, 2011–2020)                                                                                                                                                                                                                 | Fidelity Women and Investing Study 2021. https://www.businesswire.com/news/home/20211008005269/en/                                                   |
| Context: women's returns 1.8 pp / year higher (2,800 investors, 3 years)                                                                                                                                                                                                                 | Warwick Business School / Barclays Smart Investor (2018). https://www.wbs.ac.uk/news/are-women-better-investors-than-men/                            |

## 4. Adjusted ("same role") gender pay gap ✅

| Country | Value | Flag    | Source                                                                                                                                                                                                                  |
| ------- | ----- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NL      | 6.1%  | country | CBS Monitor Loonverschillen 2024, private sector, corrected hourly wage. https://www.cbs.nl/nl-nl/longread/aanvullende-statistische-diensten/2025/monitor-loonverschillen-mannen-en-vrouwen-2024                        |
| DE      | 6%    | country | Destatis, bereinigter Gender Pay Gap 2025. https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/12/PD25_453_621.html                                                                                               |
| FR      | 3.8%  | country | INSEE, same job in same establishment, 2023 (via HCREP 2025). https://strategie.gouv.fr/files/2025-03/04032025_HCREP-INSEE.pdf                                                                                          |
| ES      | 10.9% | country | Eurostat, Leythienne & Pérez-Julián, _Gender pay gaps in the EU, 2021 ed., revision 1_ (March 2022), Table 2, unexplained gap, SES 2018. https://ec.europa.eu/eurostat/documents/3888793/14368632/KS-TC-22-002-EN-N.pdf |
| IT      | 10.9% | country | Same Eurostat paper, Table 2.                                                                                                                                                                                           |
| IE      | 16.6% | country | Same Eurostat paper, Table 2.                                                                                                                                                                                           |
| EU      | 9.4%  | –       | Boll & Lagemann (2018) for the European Commission, SES 2014, unexplained gap. https://www.saage-network.eu/sites/default/files/media/publication/DS0118112ENN-en.pdf                                                   |

Notes:

- No national adjusted figure exists for IT or IE (ISTAT publishes only the raw gap; the ESRI work for
  IE, Doorley et al. 2021, IZA DP 14441, gives 0–20% across the wage distribution, no single figure).
- Cross-check for ES: Anghel & Conde-Ruiz (2023, FEDEA EEE 2023/06), adjusted gap 13.3% in 2018.
  https://documentos.fedea.net/pubs/eee/2023/eee2023-06.pdf
- Methods differ: the Eurostat decomposition gives NL 10.8%, DE 10.0%, FR 11.9%, EU27 11.2%, all
  higher than the national figures above. So ES, IT and IE look worse partly because of the method.
  Decision (owner): keep the mix; ES, IT and IE carry a `note` shown in the assumptions panel
  explaining why their gap may look larger.
- Never use the headline unadjusted Eurostat gap (double counts part-time, sector and promotions).

## 5. Career events

| Value                                                                                                                                                                                                                      | Flag        | Status | Source                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Promotion rate per year: **men 7.3%, women 4.9%** (1.5×) for the same background, incl. career breaks. Gap is largest early in careers (years 2–5: 8.5% vs 5.2%), smallest after 10 years (4.6% vs 3.7%)                   | eu-fallback | ✅     | Kauhanen & Napari (2011), _Gender Differences in Careers_, ETLA DP 1241, Table 3 (linear probability model, Finnish white-collar linked employer-employee data 1981–2006). Same data as the promotion raise. https://www.etla.fi/wp-content/uploads/2012/09/dp1241.pdf . Replaces McKinsey/LeanIn (US). |
| Promotion raise: **+4%** on top of normal wage growth (in-firm promotion; +5.8% with an employer change)                                                                                                                   | eu-fallback | ✅     | Kauhanen & Napari (2012), _Career and Wage Dynamics_, ETLA DP 1244, Finnish linked employer-employee data, fixed effects. Context: Baker, Gibbs & Holmström (1994) 6% (US). https://www.etla.fi/wp-content/uploads/2012/09/dp1244.pdf                                                                   |
| Child penalty (mothers' earnings, long run): NL 46%, DE 61%, ES 28%, FR 20%, IT 43%, IE 28%_, EU 29%_                                                                                                                      | country     | ✅     | See table below.                                                                                                                                                                                                                                                                                        |
| Fatherhood premium: **0%**                                                                                                                                                                                                 | eu-fallback | ✅     | Kleven et al. (2019), event studies in 6 countries: "men are essentially unaffected" by the first child. https://www.nber.org/papers/w25524                                                                                                                                                             |
| Part-time share 2025, ages 20–64, women / men: NL 60.8/19.0, DE 48.7/11.6, IT 27.7/6.0, IE 26.5/8.6, FR 25.6/8.1, ES 20.9/6.3, EU 27.5/7.8                                                                                 | country     | ✅     | Eurostat lfsa_eppga (API). https://ec.europa.eu/eurostat/databrowser/view/lfsa_eppga/default/table                                                                                                                                                                                                      |
| Paid maternity leave (weeks, avg. payment): NL 16 @100%, DE 14 @100%, FR 16 @100%, IT 21.7 @80%, IE 26 @23.4% (flat €289/wk), ES 19 @100%, EU 21.5 @81% (derived: EU-27 mean full-rate-equivalent 17.5 weeks / 21.5 weeks) | country     | ✅     | OECD Family Database PF2.1, Table PF2.1.A (updated May 2026, rules as of April 2025). https://webfs.oecd.org/els-com/Family_Database/PF2_1_Parental_leave_systems.pdf . ES: Real Decreto-ley 9/2025, BOE-A-2025-15741 (16 → 19 weeks from 31 July 2025)                                                 |

Notes:

- Fatherhood premium: cross-sectional studies (e.g. Cukrowska-Torzewska & Lovász 2020) find a wage
  premium for fathers in all 26 EU countries, but event studies show no causal earnings change. The
  twin is the same person, so the causal estimate (0%) is the right one. The cross-sectional premium is
  largely selection.
- Part-time: the old Trading Economics figure was a gap in percentage points. Women and men are now
  stored separately from the primary Eurostat table (gap = women − men, e.g. NL 41.8 pp).
- NL maternity pay is 100% up to the daily wage cap; payment rate is OECD's average.

### Child penalty by country

The engine needs the drop in **earnings**. National event studies differ in horizon and comparison
group, so the numbers are not perfectly comparable; each `source` string says which. The engine
applies each drop only for the years its study measured (`years` in `countries.ts`: NL 7, DE 10,
ES 10, FR 5, IT 15, IE 10, EU 10; the Atlas estimates run to 10 years after birth).

| Country | Earnings drop | Horizon (= years applied) / comparison                  | Source                                                                                                                                                                                                          |
| ------- | ------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NL      | 46%           | 7 years after first child, vs own no-child path         | Rabaté & Rellstab (2021), CPB Discussion Paper 424. https://www.cpb.nl/sites/default/files/omnidownload/CPB-Discussion-Paper-424-The-Child-Penalty.pdf                                                          |
| DE      | 61%           | years 5–10, mothers vs fathers                          | Kleven, Landais, Posch, Steinhauer & Zweimüller (2019), AEA P&P. https://www.nber.org/papers/w25524                                                                                                             |
| ES      | 28%           | 10 years after birth, mothers vs fathers                | de Quinto, Hospido & Sanz (2021), _The child penalty: evidence from Spain_, SERIEs 12. https://www.bde.es/wbe/en/publicaciones/analisis-economico-investigacion/documentos-ocasionales/child-penalty-spain.html |
| FR      | 20%           | 5 years after birth                                     | Pora & Wilner (2019), Insee Analyses No. 48. https://www.insee.fr/en/statistiques/4240363                                                                                                                       |
| IT      | 43%           | 15 years after birth, vs childless women; 57 log points | Casarico & Lattanzio (2021), CESifo WP 9155 (published 2023, J. Population Economics). 1 − e^−0.57 = 43%. https://www.ifo.de/DocDL/cesifo1_wp9155.pdf                                                           |
| IE \*   | 28%           | **employment**, not earnings (lower bound)              | Kleven, Landais & Leite-Mariante (2025), _The Child Penalty Atlas_, REStud. https://childpenaltyatlas.org (CSV export)                                                                                          |
| EU \*   | 29%           | **employment**, Europe                                  | Same Atlas.                                                                                                                                                                                                     |

Notes:

- Ireland has no earnings estimate for all mothers. The only one (Doris, O'Neill & Sweetman, IZA
  World of Labor) covers graduates: earnings fall 27% the year after birth and the drop grows. It
  is consistent with 28%.
- The Atlas gives one consistent **employment** penalty for all six (NL 20, FR 25, IE 28, IT 33,
  ES 38, DE 41, Europe 29). Earnings penalties are larger because they also include hours and pay.
- Fathers: 0% (see fatherhood premium).
- Context for promotions (not used, double counts part-time and motherhood): Eurostat lfsa_egais
  2025, share of employed aged 20–64 who are managers, men vs women: NL 8.7/4.2, DE 5.9/2.9,
  IT 4.7/2.6, ES 5.0/3.3, FR 8.9/5.9, IE 11.3/8.2, EU 6.5/4.2.

## 6. Twin's investment mix ✅

Rule (see DECISIONS.md): the twin is the typical man in her country. Three sources, combined in
`typicalManSplit` (src/engine/scenarios.ts):

1. **Typical household mix** (`country`): ECB HFCS 2023 wave, Statistical Tables (June 2026),
   Table D3, shares of financial asset types in total financial assets; "other" excluded and the
   rest renormalised. Deposits → savings account, mutual funds → funds, bonds → government bonds,
   listed shares → single stocks, voluntary pension and whole life insurance → life-insurance
   savings. EU = euro area.
   https://www.ecb.europa.eu/home/pdf/research/hfcn/HFCS_Statistical_Tables_Wave_2023_June_2026.pdf
2. **Index vs active funds** (`eu-fallback`): passive funds and ETFs were **41%** of equity UCITS
   at 4Q24 (ESMA, _Costs and Performance of EU Retail Investment Products 2025_), so 41% of mutual
   funds go to the index fund and 59% to active funds.
3. **Men's extra investing** (`eu-fallback`): **3.8%** of his savings move from the savings account
   to the index fund, never more than his deposits (below).

Source: Darvas & Ruer (2025), _Gender wealth inequality in the European Union: a distributional
perspective_, Bruegel Working Paper 26/2025, Table 5. ECB HFCS **2021** (wave 4), 22 EU countries,
single never-married adults aged 25–65 without children (8,817 people). Controlling for income,
education, employment status, age, inheritance, risk attitude and country, single women are
**3.8 percentage points** less likely than single men to hold risky financial assets (shares,
mutual funds, bonds), significant at 10%.
https://www.bruegel.org/working-paper/gender-wealth-inequality-european-union-distributional-perspective

Why this replaces the 2010 per-country figures (Sierminska 2017, HFCS 2010, 6–9 pp):

- Newer data (2021 vs 2010).
- Like-for-like: same income, education and job, the same logic as the same-role pay gap. The twin
  is identical apart from gender, so the raw gap would double count income effects that the engine
  models separately.
- It compares singles, so the answer is not mixed up with who in a couple holds the account.
- The raw 2021 gaps among singles are small and mixed by country (Table 4, women/men holding mutual
  funds: NL 18.4/18.2, DE 27.2/26.5, FR 7.1/10.3, IT 11.0/10.4, ES 7.1/7.0, IE 3.2/2.9; listed
  shares: NL 6.4/12.5, DE 18.3/15.9, FR 8.3/12.2, IT 6.0/5.8, ES 11.0/11.4, IE 9.5/10.5). Per type
  only, they cannot be combined into one "holds any" rate per country, so no per-country value.
- Caveat: the model also controls for risk attitude, which is partly a behaviour. 3.8 pp is
  therefore a conservative (low) estimate of the choice gap.

Context only, not used:

- Sierminska (2017) for the European Commission, _Wealth and Gender in Europe_, HFCS 2010:
  holds shares or funds, women/men: NL 17.3/25.5, ES 9.7/16.8, DE 16.7/25.9, FR 16.2/24.4,
  IT 6.1/11.8, EU15 13.3/20.8 (household's financially knowledgeable person, all households).
  https://www.saage-network.eu/sites/default/files/media/publication/Wealth-and-Gender.pdf
- 18% of women vs 31% of men invest regularly (ING 2024, via Funds Society, secondary).
- Bacher (2024): the gap is mainly participation, not risky share (**US data**, SCF).
- Household portfolios per country, HFCS wave 2023, Table D3 (% of financial assets):

  | Region    | Deposits | Mutual funds | Bonds | Listed shares | Vol. pension / life ins. | Other |
  | --------- | -------- | ------------ | ----- | ------------- | ------------------------ | ----- |
  | NL        | 62.6     | 15.8         | n/a   | 5.6           | 7.5                      | 8.1   |
  | ES        | 46.1     | 12.4         | 0.8   | 8.4           | 8.6                      | 23.8  |
  | DE        | 41.2     | 15.8         | 3.4   | 12.6          | 19.7                     | 7.2   |
  | FR        | 40.4     | 9.1          | 0.4   | 8.7           | 35.2                     | 6.2   |
  | IT        | 38.7     | 10.3         | 10.1  | 9.6           | 5.8                      | 25.4  |
  | IE        | 40.7     | 9.0          | 2.3   | 9.0           | 29.5                     | 9.6   |
  | Euro area | 44.1     | 13.3         | 3.0   | 9.7           | 18.3                     | 11.6  |

## 7. Retirement contributions (invested only) ✅

Decision (agreed with project owner): the field counts **only contributions that are actually
invested**. State pay-as-you-go pensions are excluded from both gardens and noted in the UI.

| Country | Invested default (% of gross)                          | Source / reasoning                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NL      | 11.6%                                                  | OECD Pensions at a Glance 2025, Table 8.1: quasi-mandatory occupational 18.6% nominal (6.2 employee + 12.4 employer) above a franchise. Effective total at average earnings 22.0% minus AOW (18% × 0.58 ceiling = 10.4%) = **11.6%**. Observed: 7.2% of average wage per active member (Fig. 9.2, 2023).                                                                                                                                                                           |
| IE      | 3.5% from 2026 → 7% (2029) → 10.5% (2032) → 14% (2035) | MyFutureFund auto-enrolment: employee 1.5 + employer 1.5 + State 0.5 to start, matched increases every 3 years (OECD PaG 2025 ch. 1; gov.ie). Ages 23–60, earnings ≥ €20,000, on earnings up to €80,000; opt-out after 6 months.                                                                                                                                                                                                                                                   |
| IT      | 0%, or 7.41% if her TFR goes to a pension fund         | Mandatory pension is PAYG (33.0%, Table 8.1). Onboarding asks Italian users whether their TFR goes to a pension fund. Yes: TFR accrual = 1/13.5 of annual pay = **7.41%** (Codice civile art. 2120). No: TFR kept with the employer is not invested (revalued at 1.5% + 75% of inflation), so 0%. OECD PaG 2025 ch. 9: a vast majority keep TFR with the employer; 14% participate. The often quoted 6.91% (net of a 0.5% INPS contribution) was not verified from a primary text. |
| ES      | 0%                                                     | Table 8.1: public PAYG only (28.3%).                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| DE      | 0%                                                     | Table 8.1: public PAYG only (18.6%). Occupational plans are voluntary (auto-enrolment only if a collective agreement sets it up).                                                                                                                                                                                                                                                                                                                                                  |
| FR      | 0%                                                     | Table 8.1: public PAYG only (27.8%).                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| EU      | 0%                                                     | Same reasoning; most EU mandatory schemes are PAYG.                                                                                                                                                                                                                                                                                                                                                                                                                                |

Source PDF: https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/11/pensions-at-a-glance-2025_76510fe4/e40274c1-en.pdf

## 7b. Retirement age, years of retirement and pension growth ✅

- Retirement age (both twins), owner decision: the general age **set in law, including rises
  already legislated**. Finnish Centre for Pensions, _Retirement ages_ comparison (updated to 2026).
  https://www.etk.fi/en/international-affairs/international-comparisons/retirement-ages/

  | NL                                                   | ES        | DE        | FR              | IT                             | IE                  |
  | ---------------------------------------------------- | --------- | --------- | --------------- | ------------------------------ | ------------------- |
  | 67 y 3 m (from 2028, then linked to life expectancy) | 67 (2027) | 67 (2031) | 64 (born 1969+) | 67 (linked to life expectancy) | 66 (flexible 66–70) |

  France: the LFSS 2026 (law no. 2025-1403, art. 105) freezes 62 y 9 m only for people born
  1964–1968; anyone born 1969 or later retires at 64. https://www.ofce.fr/blog2024/fr/2026/20260129_MD/
  EU fallback: OECD average future normal retirement age 66.4 (men; women 65.9), PaG 2025.

- Years of retirement: Eurostat demo_mlexpec, life expectancy at the retirement age, both sexes,
  2024: NL 18.3 (at 67), ES 20.2 (67), DE 18.1 (67), FR 22.7 (64), IT 19.7 (67), IE 20.2 (66),
  EU 19.4 (66). Same figure for both twins.
- Monthly income in retirement (replaces "years of rent", owner decision): the amount paid out in
  equal monthly instalments over those years, the rest still growing at the pension return.
- Retirement field growth: **2.5% real**, OECD _Pensions at a Glance 2025_ base case.
- Partner's paid leave (baby planning card): OECD PF2.1 Table PF2.1.B, total paid leave earmarked
  for fathers: NL 15 wks at 75.5%, DE 8.7 at 55.3%, FR 30.2 at 25.6%, IT 15 at 39.3%, IE 9 at
  23.4%, EU 13.3 wks; ES 19 wks at 100% (Real Decreto-ley 9/2025).

## 7c. Net pay estimate ✅

OECD _Taxing Wages 2025_ (data explorer DF_TW_COU), net personal average tax rate (income tax +
employee social security contributions − cash benefits), single person without children, 2025.
Gross earnings in EUR at 67% / 100% / 167% of the average wage and the rate at each:

| Country                                  | 67% AW          | 100% AW         | 167% AW          |
| ---------------------------------------- | --------------- | --------------- | ---------------- |
| NL                                       | €46,249 · 18.3% | €69,028 · 27.9% | €115,278 · 37.2% |
| ES                                       | €21,895 · 18.9% | €32,678 · 23.5% | €54,573 · 29.7%  |
| DE                                       | €44,689 · 34.1% | €66,700 · 38.7% | €111,389 · 42.3% |
| FR                                       | €30,796 · 23.7% | €45,964 · 28.0% | €76,761 · 33.8%  |
| IT                                       | €24,518 · 19.1% | €36,594 · 28.6% | €61,112 · 39.9%  |
| IE                                       | €40,373 · 16.1% | €60,258 · 25.1% | €100,630 · 35.5% |
| EU (mean of 17 euro-area OECD countries) | €29,396 · 23.7% | €43,875 · 29.8% | €73,271 · 35.5%  |

The engine interpolates linearly between these points and keeps the end rates flat outside them.
It is an estimate for a single person; real net pay depends on household and deductions.
https://www.oecd.org/en/publications/taxing-wages-2025_b3a95829-en.html

## 8. Real wage growth ✅

Hourly labour productivity growth, average 2022–2070, EC 2024 Ageing Report (Institutional Paper
257), Table I.3.3. The report assumes average wages grow with labour productivity.
https://economy-finance.ec.europa.eu/publications/2024-ageing-report-underlying-assumptions-and-projection-methodologies_en

| NL   | ES   | DE   | FR   | IT   | IE   | EU   |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 1.1% | 1.3% | 1.3% | 1.0% | 1.2% | 1.8% | 1.4% |

## 9. Real-life units

| Value                                              | NL     | ES     | DE     | FR     | IT     | IE     | EU     | Status | Source                                                                                                                                                                                                    |
| -------------------------------------------------- | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monthly rent, 1-bedroom flat, capital, 2025 (€)    | 1,800  | 1,300  | 1,350  | 1,550  | 1,300  | 2,000  | 1,150  | ✅     | Eurostat prc_colc_rents (rents used for EU staff correction coefficients). NL = The Hague. EU = median of the 27 EU capitals. https://ec.europa.eu/eurostat/databrowser/view/prc_colc_rents/default/table |
| Fully funded sabbatical year = median net income € | 34,466 | 20,367 | 28,891 | 26,459 | 22,062 | 35,138 | 22,939 | ✅     | Eurostat ilc_di03, median equivalised net income, EU-SILC 2025 (income year 2024). https://ec.europa.eu/eurostat/databrowser/view/ilc_di03/default/table                                                  |

Rent: no official source publishes a comparable national average rent in euros (Eurostat and the
OECD Affordable Housing Database only give rent as a share of income). These are capital-city market
rents, higher than a typical national rent. Owner decision: keep them, labelled "rent of a 1-bed
flat in <capital>", because capital rents are what people feel today.

## Financial regulators (checklist) ✅

Used in "My checklist" ("I checked the provider is authorised with …"). The official national
competent authorities for investment firms under MiFID II, linked to their own sites:

| Region | Regulator                                       | Site                       |
| ------ | ----------------------------------------------- | -------------------------- |
| NL     | AFM (Autoriteit Financiële Markten)             | https://www.afm.nl         |
| ES     | CNMV (Comisión Nacional del Mercado de Valores) | https://www.cnmv.es        |
| DE     | BaFin                                           | https://www.bafin.de       |
| FR     | AMF (Autorité des marchés financiers)           | https://www.amf-france.org |
| IT     | CONSOB                                          | https://www.consob.it      |
| IE     | Central Bank of Ireland                         | https://www.centralbank.ie |
| EU     | ESMA (lists every national competent authority) | https://www.esma.europa.eu |

Fund costs in "Your plan" and the checklist: ESMA 2025, MR-CP.14 (see the returns table above:
0.21% ETFs, 1.28% active equity funds, 2024).

## Principles ("How Plant It thinks") ✅

Text lives in `src/data/principles.ts`; each principle cites its evidence. Checked against the
original papers or the authors' and publishers' own pages (November 2026).

| Principle                            | Evidence                                                                                                                                                                                                                                |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Care is work, too                    | Waring (1988), _If Women Counted_ (founding text of feminist economics: unpaid work left out of national accounts). Folbre (2001), _The Invisible Heart_, The New Press (care undervalued because women provided it at low or no cost). |
| The gap comes from how work is built | Goldin (2021), _Career and Family_, Princeton UP (2023 Nobel laureate; "greedy work", gap widens after the first child). Kleven et al. (2019), _Child Penalties Across Countries_, AEA P&P 109.                                         |
| Count wealth, not just pay           | Chang (2010), _Shortchanged: Why Women Have Less Wealth_, Oxford UP ("wealth escalator", "debt anchor"; US data). Eurostat (2026): pension gap 24.5% in 2024.                                                                           |
| What isn't measured isn't fixed      | Criado Perez (2019), _Invisible Women_ (data that treats men as the default).                                                                                                                                                           |
| Fix the system, not the woman        | Orgad & Gill (2022), _Confidence Culture_, Duke UP (confidence messaging makes women responsible and leaves structures untouched).                                                                                                      |
| Learn investing, not budgeting       | Eurosystem FLN (2026): no gender gap in everyday behaviour, clear gap in investment knowledge. Lusardi & Mitchell (2008), _Planning and Financial Literacy: How Do Women Fare?_, AER 98(2).                                             |
| Give your money a job                | Zelizer (1994), _The Social Meaning of Money_ (earmarking; Princeton UP edition 2017).                                                                                                                                                  |
| Invest more, behave like you         | Barber & Odean (2001), _Boys Will Be Boys_, QJE 116(1): men traded 45% more, net risk-adjusted returns ~1.4 pp/yr lower. Darvas & Ruer (2025), Bruegel WP 26/2025 (see section 6).                                                      |
| Buffer first                         | Vanguard (2025), emergency savings and financial well-being: ≥$2,000 saved linked to 21% higher well-being (12,400 Vanguard investors, correlational). Eurosystem FLN (2026) on women's resilience.                                     |
| Match money to its time              | UBS Global Investment Returns Yearbook 2026: equities beat bonds, bills and inflation in every country with a continuous history since 1900; 6.6% vs 1.6% real a year (1900–2025).                                                      |
| Start early                          | Plant It engine, monthly compounding, with the returns in this file.                                                                                                                                                                    |
| Keep costs low                       | Sharpe (1991), _The Arithmetic of Active Management_, FAJ 47(1). ESMA 2025 MR-CP.14: ETFs 0.21% vs active 1.28% (2024).                                                                                                                 |
| Spread widely                        | Bessembinder (2018), _Do Stocks Outperform Treasury Bills?_, JFE 129(3): most US stocks since 1926 trail T-bills; the best 4% explain the market's net gain.                                                                            |
| Trade less                           | Barber & Odean (2000), _Trading Is Hazardous to Your Wealth_, JF 55(2): most active households 11.4%/yr vs market 17.9% (1991–96).                                                                                                      |
| Make it automatic                    | Madrian & Shea (2001), _The Power of Suggestion_, QJE 116(4). Thaler & Benartzi (2004), _Save More Tomorrow_, JPE 112(S1): 3.5% → 13.6% after four raises; US DoL CLEAR rates causal evidence low.                                      |
| Education, not advice                | ESMA (2023) supervisory briefing on the definition of investment advice under MiFID II.                                                                                                                                                 |
