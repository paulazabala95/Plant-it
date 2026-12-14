/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
// Sourced per-country defaults. Every value has a row in SOURCES.md and a one-line `source`
// string shown in the "adjust assumptions" panel.
//
// Units: rates and shares are fractions (0.109 = 10.9%), money is EUR, durations are weeks.
// `coverage` is 'country' when the country has its own figure, 'eu-fallback' otherwise.

export type CountryCode = 'NL' | 'ES' | 'DE' | 'FR' | 'IT' | 'IE'
export type Region = CountryCode | 'EU'
export type Coverage = 'country' | 'eu-fallback'

export interface Sourced<T> {
  value: T
  coverage: Coverage
  source: string
  /** Extra context shown next to the value in the assumptions panel. */
  note?: string
}

/** Share of gross salary paid into an invested (funded) pension, from a calendar year on. */
export interface PensionStep {
  fromYear: number
  rate: number
}

export interface MaternityLeave {
  weeks: number
  /** Average share of previous earnings paid during the leave. */
  paymentRate: number
}

export interface PartTime {
  /** Share of employed women (20-64) working part-time. */
  women: number
  /** Share of employed men (20-64) working part-time. */
  men: number
}

/** Share of gross pay lost to income tax and employee social contributions, at a gross salary. */
export interface TaxPoint {
  gross: number
  rate: number
}

export interface ChildPenalty {
  drop: number
  years: number
}

/** Typical household financial assets (shares of financial assets, 'other' left out). */
export interface HouseholdMix {
  deposits: number
  mutualFunds: number
  bonds: number
  listedShares: number
  lifeAndPension: number
}

/** Yearly probability of being promoted. */
export interface PromotionRate {
  women: number
  men: number
}

export interface CountryDefaults {
  code: Region
  name: string
  /** Adjusted ("same role") gender pay gap. Never the headline unadjusted gap. */
  samePayGap: Sourced<number>
  /** Contributions that are actually invested by default (state PAYG pensions excluded). */
  investedPension: Sourced<PensionStep[]>
  /** Invested contributions if she answers that her pension fund is active (Italy: TFR). */
  optionalPensionFund?: Sourced<PensionStep[]>
  maternityLeave: Sourced<MaternityLeave>
  partTime: Sourced<PartTime>
  /** Age both twins stop working and the gardens are counted. */
  retirementAge: Sourced<number>
  /** Years left to live at retirement age (both twins use the same figure). */
  lifeExpectancy: Sourced<number>
  /** Paid leave a partner can take for a new baby (fathers' entitlement). */
  partnerLeave: Sourced<{ weeks: number; paymentRate?: number }>
  /** Net personal average tax rate (income tax + employee social contributions) at 67%, 100%
   * and 167% of the average wage, single person without children. Used to estimate net pay. */
  netPayTax: Sourced<TaxPoint[]>
  /** Real (after inflation) wage growth per year. */
  realWageGrowth: Sourced<number>
  /** Yearly promotion probability, women vs men with the same background. */
  promotionRate: Sourced<PromotionRate>
  /** Pay rise on promotion, on top of normal wage growth. */
  promotionRaise: Sourced<number>
  /**
   * Drop in a mother's earnings after her first child, for the years the study measured
   * (fathers: fatherhoodPremium). Pay returns to full after `years`.
   */
  childPenalty: Sourced<ChildPenalty>
  /** Change in a man's earnings after becoming a father. */
  fatherhoodPremium: Sourced<number>
  /** Country name inside a sentence ("in the Netherlands"). */
  inName?: string
  /** City the rent figure is for (shown with "years of rent"). */
  rentCity: string
  /** Yardstick for "years of rent": monthly rent, 1-bedroom flat. */
  monthlyRent: Sourced<number>
  /** Yardstick for "fully funded sabbatical years": one year of median net income. */
  sabbaticalYear: Sourced<number>
  /**
   * Share of his savings the twin moves from cash to the index fund compared with her split:
   * the like-for-like gender gap in holding shares, funds or bonds (see DECISIONS.md).
   */
  twinInvestShift: Sourced<number>
  /** Typical savings mix in the country; the twin's starting point (see DECISIONS.md). */
  typicalMix: Sourced<HouseholdMix>
}

const SRC = {
  eurostatGpg:
    'Eurostat, Leythienne & Pérez-Julián, Gender pay gaps in the EU (2021 ed., rev. 2022), unexplained gap, SES 2018',
  oecdPag: 'OECD Pensions at a Glance 2025, Table 8.1 (mandatory contributions, 2024)',
  oecdLeave: 'OECD Family Database PF2.1, Table PF2.1.A (entitlements as of April 2025)',
  partTime: 'Eurostat lfsa_eppga, part-time employment, ages 20-64, 2025',
  retirement:
    'Finnish Centre for Pensions, retirement ages 2026: general age set in law, incl. scheduled rises',
  lifeExpectancy: 'Eurostat demo_mlexpec, life expectancy at retirement age, men and women, 2024',
  partnerLeave: 'OECD Family Database PF2.1, Table PF2.1.B: paid leave for fathers (April 2025)',
  hfcs: 'ECB Household Finance and Consumption Survey 2023, Table D3: typical household financial assets',
  tax: 'OECD Taxing Wages 2025: net personal average tax rate, single, no children, 67/100/167% of average wage',
  ageing: 'European Commission 2024 Ageing Report, hourly labour productivity growth 2022-2070',
  promotion:
    'Kauhanen & Napari (2012), ETLA DP 1244: in-firm promotion raises wages by 4% (Finnish linked data)',
  fatherhood:
    "Kleven et al. (2019), Child Penalties Across Countries: fathers' earnings essentially unaffected",
  rent: 'Eurostat prc_colc_rents, average rent of a 1-bedroom flat in the capital, 2025',
  income: 'Eurostat ilc_di03, median equivalised net income, EU-SILC 2025',
  investGap:
    'Darvas & Ruer (2025), Bruegel WP 26/2025, Table 5: single women 3.8 pp less likely to hold risky assets (HFCS 2021, EU22)',
  promotionRate:
    'Kauhanen & Napari (2011), ETLA DP 1241, Table 3: yearly promotion probability 7.3% men vs 4.9% women (Finnish linked data)',
}

const country = <T>(value: T, source: string, note?: string): Sourced<T> => ({
  value,
  coverage: 'country',
  source,
  ...(note && { note }),
})

const EUROSTAT_METHOD_NOTE =
  "National same-role figures do not exist here, so this uses Eurostat. Eurostat's method gives higher gaps everywhere (NL 10.8%, DE 10.0%, FR 11.9%), so the gap looks larger partly because of the method."

const euFallback = <T>(value: T, source: string, note?: string): Sourced<T> => ({
  value,
  coverage: 'eu-fallback',
  source,
  ...(note && { note }),
})

const NO_INVESTED_PENSION = [{ fromYear: 2024, rate: 0 }]

// Same EU-wide evidence for every country (no national figures).
const promotionRaise = euFallback(0.04, SRC.promotion)
const fatherhoodPremium = euFallback(0, SRC.fatherhood)
const promotionRate = euFallback({ women: 0.049, men: 0.073 }, SRC.promotionRate)
const twinInvestShift = euFallback(
  0.038,
  SRC.investGap,
  'Compares single, never-married adults aged 25-65 without children, with the same income, education, job, age, inheritance and risk attitude.',
)

export const EU: CountryDefaults = {
  code: 'EU',
  name: 'EU average',
  samePayGap: country(
    0.094,
    'Boll & Lagemann (2018) for the European Commission, unexplained gap, SES 2014',
  ),
  investedPension: country(
    NO_INVESTED_PENSION,
    `${SRC.oecdPag}: most EU mandatory pensions are pay-as-you-go`,
  ),
  maternityLeave: country(
    { weeks: 21.5, paymentRate: 0.81 },
    `${SRC.oecdLeave}, EU average; pay rate = mean full-rate weeks (17.5) / weeks (21.5)`,
  ),
  partTime: country({ women: 0.275, men: 0.078 }, `${SRC.partTime}, EU27`),
  retirementAge: country(
    66.4,
    'OECD Pensions at a Glance 2025: average future normal retirement age (men; women 65.9)',
  ),
  lifeExpectancy: country(19.4, `${SRC.lifeExpectancy}, EU27 at 66`),
  partnerLeave: country({ weeks: 13.3 }, `${SRC.partnerLeave}, EU average`),
  netPayTax: country(
    [
      { gross: 29396, rate: 0.2368 },
      { gross: 43875, rate: 0.2977 },
      { gross: 73271, rate: 0.3553 },
    ],
    `${SRC.tax}, mean of 17 euro-area OECD countries`,
  ),
  realWageGrowth: country(0.014, `${SRC.ageing}, EU`),
  promotionRate,
  promotionRaise,
  fatherhoodPremium,
  childPenalty: euFallback(
    { drop: 0.29, years: 10 },
    'Kleven, Landais & Leite-Mariante (2025), Child Penalty Atlas, Europe: employment penalty 29%',
    'Employment, not earnings: a lower bound for the earnings drop.',
  ),
  rentCity: 'an EU capital',
  monthlyRent: country(1150, `${SRC.rent}, median of the 27 EU capitals`),
  sabbaticalYear: country(22939, `${SRC.income}, EU27`),
  twinInvestShift,
  typicalMix: country(
    { deposits: 0.499, mutualFunds: 0.15, bonds: 0.034, listedShares: 0.11, lifeAndPension: 0.207 },
    `${SRC.hfcs}, euro area`,
  ),
}

export const COUNTRIES: Record<CountryCode, CountryDefaults> = {
  NL: {
    code: 'NL',
    name: 'Netherlands',
    inName: 'the Netherlands',
    samePayGap: country(
      0.061,
      'CBS Monitor Loonverschillen 2024, private sector, corrected hourly wage gap',
    ),
    investedPension: country(
      [{ fromYear: 2024, rate: 0.116 }],
      `${SRC.oecdPag}: quasi-mandatory occupational pension, effective rate at average earnings`,
    ),
    maternityLeave: country({ weeks: 16, paymentRate: 1 }, SRC.oecdLeave),
    partTime: country({ women: 0.608, men: 0.19 }, SRC.partTime),
    retirementAge: country(
      67.25,
      SRC.retirement,
      'Rises to 67 years and 3 months in 2028, then follows life expectancy.',
    ),
    lifeExpectancy: country(18.3, `${SRC.lifeExpectancy}, at 67`),
    partnerLeave: country({ weeks: 15, paymentRate: 0.755 }, SRC.partnerLeave),
    netPayTax: country(
      [
        { gross: 46249, rate: 0.1834 },
        { gross: 69028, rate: 0.2786 },
        { gross: 115278, rate: 0.3723 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.011, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.46, years: 7 },
      'Rabaté & Rellstab (2021), CPB DP 424: earnings 46% lower 7 years after first child',
    ),
    rentCity: 'The Hague',
    monthlyRent: country(1800, `${SRC.rent} (The Hague, no Amsterdam figure)`),
    sabbaticalYear: country(34466, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.684,
        mutualFunds: 0.173,
        bonds: 0.0,
        listedShares: 0.061,
        lifeAndPension: 0.082,
      },
      SRC.hfcs,
    ),
  },
  ES: {
    code: 'ES',
    name: 'Spain',
    samePayGap: country(0.109, SRC.eurostatGpg, EUROSTAT_METHOD_NOTE),
    investedPension: country(NO_INVESTED_PENSION, `${SRC.oecdPag}: public pay-as-you-go only`),
    maternityLeave: country(
      { weeks: 19, paymentRate: 1 },
      'Real Decreto-ley 9/2025 (BOE 30 July 2025): 19 weeks per parent at 100%',
    ),
    partTime: country({ women: 0.209, men: 0.063 }, SRC.partTime),
    retirementAge: country(
      67,
      SRC.retirement,
      '66 years 10 months in 2026, 67 from 2027. 65 with 38.5 years of contributions.',
    ),
    lifeExpectancy: country(20.2, `${SRC.lifeExpectancy}, at 67`),
    partnerLeave: country(
      { weeks: 19, paymentRate: 1 },
      'Real Decreto-ley 9/2025: 19 weeks for each parent at 100%',
    ),
    netPayTax: country(
      [
        { gross: 21895, rate: 0.1886 },
        { gross: 32678, rate: 0.2354 },
        { gross: 54573, rate: 0.2972 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.013, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.28, years: 10 },
      'de Quinto, Hospido & Sanz (2021), SERIEs 12: earnings 28% lower 10 years after birth',
    ),
    rentCity: 'Madrid',
    monthlyRent: country(1300, `${SRC.rent} (Madrid)`),
    sabbaticalYear: country(20367, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.604,
        mutualFunds: 0.163,
        bonds: 0.01,
        listedShares: 0.11,
        lifeAndPension: 0.113,
      },
      SRC.hfcs,
    ),
  },
  DE: {
    code: 'DE',
    name: 'Germany',
    samePayGap: country(0.06, 'Destatis, bereinigter Gender Pay Gap 2025'),
    investedPension: country(NO_INVESTED_PENSION, `${SRC.oecdPag}: public pay-as-you-go only`),
    maternityLeave: country({ weeks: 14, paymentRate: 1 }, SRC.oecdLeave),
    partTime: country({ women: 0.487, men: 0.116 }, SRC.partTime),
    retirementAge: country(67, SRC.retirement, '66 years 4 months in 2026, rising to 67 by 2031.'),
    lifeExpectancy: country(18.1, `${SRC.lifeExpectancy}, at 67`),
    partnerLeave: country({ weeks: 8.7, paymentRate: 0.553 }, SRC.partnerLeave),
    netPayTax: country(
      [
        { gross: 44689, rate: 0.3414 },
        { gross: 66700, rate: 0.3868 },
        { gross: 111389, rate: 0.4231 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.013, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.61, years: 10 },
      'Kleven et al. (2019), Child Penalties Across Countries: earnings, years 5-10 after birth',
    ),
    rentCity: 'Berlin',
    monthlyRent: country(1350, `${SRC.rent} (Berlin)`),
    sabbaticalYear: country(28891, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.444,
        mutualFunds: 0.17,
        bonds: 0.037,
        listedShares: 0.136,
        lifeAndPension: 0.213,
      },
      SRC.hfcs,
    ),
  },
  FR: {
    code: 'FR',
    name: 'France',
    samePayGap: country(0.038, 'INSEE, same job in same establishment, 2023 (via HCREP 2025)'),
    investedPension: country(NO_INVESTED_PENSION, `${SRC.oecdPag}: public pay-as-you-go only`),
    maternityLeave: country({ weeks: 16, paymentRate: 1 }, SRC.oecdLeave),
    partTime: country({ women: 0.256, men: 0.081 }, SRC.partTime),
    retirementAge: country(
      64,
      SRC.retirement,
      '64 for anyone born in 1969 or later. The 2025 suspension (LFSS 2026) only freezes 62 years 9 months for people born 1964-1968.',
    ),
    lifeExpectancy: country(22.7, `${SRC.lifeExpectancy}, at 64`),
    partnerLeave: country({ weeks: 30.2, paymentRate: 0.256 }, SRC.partnerLeave),
    netPayTax: country(
      [
        { gross: 30796, rate: 0.237 },
        { gross: 45964, rate: 0.2798 },
        { gross: 76761, rate: 0.3376 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.01, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.2, years: 5 },
      'Pora & Wilner (2019), Insee Analyses 48: labour earnings 20% lower 5 years after birth',
    ),
    rentCity: 'Paris',
    monthlyRent: country(1550, `${SRC.rent} (Paris)`),
    sabbaticalYear: country(26459, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.431,
        mutualFunds: 0.097,
        bonds: 0.004,
        listedShares: 0.093,
        lifeAndPension: 0.375,
      },
      SRC.hfcs,
    ),
  },
  IT: {
    code: 'IT',
    name: 'Italy',
    samePayGap: country(0.109, SRC.eurostatGpg, EUROSTAT_METHOD_NOTE),
    investedPension: country(
      NO_INVESTED_PENSION,
      `${SRC.oecdPag}: public pay-as-you-go; TFR kept with the employer is not invested`,
    ),
    optionalPensionFund: country(
      [{ fromYear: 2024, rate: 0.0741 }],
      'Codice civile art. 2120: TFR accrues 1/13.5 of annual pay, paid into the pension fund',
    ),
    maternityLeave: country({ weeks: 21.7, paymentRate: 0.8 }, SRC.oecdLeave),
    partTime: country({ women: 0.277, men: 0.06 }, SRC.partTime),
    retirementAge: country(
      67,
      SRC.retirement,
      'Follows life expectancy, reviewed every two years.',
    ),
    lifeExpectancy: country(19.7, `${SRC.lifeExpectancy}, at 67`),
    partnerLeave: country({ weeks: 15, paymentRate: 0.393 }, SRC.partnerLeave),
    netPayTax: country(
      [
        { gross: 24518, rate: 0.1912 },
        { gross: 36594, rate: 0.2863 },
        { gross: 61112, rate: 0.3985 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.012, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.43, years: 15 },
      'Casarico & Lattanzio (2021), CESifo WP 9155: 57 log points lower annual earnings 15 years after birth',
      'Compared with childless women, not fathers; 1 - e^-0.57 = 43%.',
    ),
    rentCity: 'Rome',
    monthlyRent: country(1300, `${SRC.rent} (Rome)`),
    sabbaticalYear: country(22062, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.519,
        mutualFunds: 0.138,
        bonds: 0.136,
        listedShares: 0.129,
        lifeAndPension: 0.078,
      },
      SRC.hfcs,
    ),
  },
  IE: {
    code: 'IE',
    name: 'Ireland',
    samePayGap: country(0.166, SRC.eurostatGpg, EUROSTAT_METHOD_NOTE),
    investedPension: country(
      [
        { fromYear: 2026, rate: 0.035 },
        { fromYear: 2029, rate: 0.07 },
        { fromYear: 2032, rate: 0.105 },
        { fromYear: 2035, rate: 0.14 },
      ],
      'Auto-enrolment (MyFutureFund) from 2026, employee + employer + State (gov.ie; OECD PaG 2025)',
    ),
    maternityLeave: country({ weeks: 26, paymentRate: 0.234 }, SRC.oecdLeave),
    partTime: country({ women: 0.265, men: 0.086 }, SRC.partTime),
    retirementAge: country(66, SRC.retirement, 'Flexible from 66 to 70.'),
    lifeExpectancy: country(20.2, `${SRC.lifeExpectancy}, at 66`),
    partnerLeave: country({ weeks: 9, paymentRate: 0.234 }, SRC.partnerLeave),
    netPayTax: country(
      [
        { gross: 40373, rate: 0.1607 },
        { gross: 60258, rate: 0.251 },
        { gross: 100630, rate: 0.3545 },
      ],
      SRC.tax,
    ),
    realWageGrowth: country(0.018, SRC.ageing),
    promotionRate,
    promotionRaise,
    fatherhoodPremium,
    childPenalty: country(
      { drop: 0.28, years: 10 },
      'Kleven, Landais & Leite-Mariante (2025), Child Penalty Atlas, Ireland: employment penalty 28%',
      'No earnings estimate for all Irish mothers; employment is a lower bound for the earnings drop.',
    ),
    rentCity: 'Dublin',
    monthlyRent: country(2000, `${SRC.rent} (Dublin)`),
    sabbaticalYear: country(35138, SRC.income),
    twinInvestShift,
    typicalMix: country(
      {
        deposits: 0.45,
        mutualFunds: 0.099,
        bonds: 0.025,
        listedShares: 0.099,
        lifeAndPension: 0.326,
      },
      SRC.hfcs,
    ),
  },
}
