/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
// Sourced assumptions shared by every country. See SOURCES.md sections 1-3 and 7.
// Rates are real (after inflation), per year, as fractions.

export const GARDEN_OPTIONS = [
  'cash',
  'greenhouse',
  'governmentBonds',
  'indexFund',
  'activeFund',
  'sustainableFund',
  'singleStocks',
  'crypto',
  'lifeInsurance',
] as const

export type GardenOption = (typeof GARDEN_OPTIONS)[number]

/**
 * Options where the twin's overtrading cost applies. Barber & Odean (2001) measured accounts
 * picking individual stocks, so it is not applied to index or sustainable funds.
 */
export const OVERTRADED_OPTIONS: readonly GardenOption[] = ['singleStocks', 'crypto']

/** Options "her at her best" may use. Never single stocks or crypto. */
export const RECOMMENDED_OPTIONS: readonly GardenOption[] = ['indexFund', 'sustainableFund']

export const INFLATION = 0.02

export const REAL_RETURNS: Record<GardenOption, number> = {
  cash: -0.02,
  greenhouse: -0.002,
  governmentBonds: 0.017,
  indexFund: 0.05,
  activeFund: 0.039,
  sustainableFund: 0.05,
  singleStocks: 0.005,
  crypto: 0,
  lifeInsurance: 0.006,
}

/** Extra yearly trading cost of the twin (Barber & Odean 2001: 0.078 pp monthly × 12 ≈ 0.94 pp annually). */
export const TWIN_TRADING_DRAG = 0.0094

/** Net real return on funded pensions (OECD Pensions at a Glance 2025, base case). */
export const PENSION_REAL_RETURN = 0.025

/** "Her at her best" keeps this share of savings in the greenhouse as an illustrative buffer. */
export const DEFAULT_CASH_BUFFER = 0.1

/** One-line sources for the assumptions panel (full entries in SOURCES.md). */
export const ASSUMPTION_SOURCES = {
  inflation: 'ECB medium-term inflation target (2021 strategy review)',
  cash: '0% interest minus 2% inflation',
  greenhouse: 'ECB MFI interest rate statistics: euro-area deposits ~1.8% nominal (Oct 2025)',
  governmentBonds: 'UBS Global Investment Returns Yearbook 2025: world bonds, real, 1900-2024',
  indexFund:
    'UBS Yearbook 2025: world equities 5.2% real (1900-2024), minus 0.21% ETF ongoing cost (ESMA 2025)',
  activeFund: 'World equities 5.2% minus 1.28% active fund ongoing cost (ESMA 2025, MR-CP.14)',
  sustainableFund:
    'Morningstar (2020): no consistent long-run gap vs conventional funds; same as index',
  singleStocks: 'Bessembinder (2018): the typical stock returns about as much as T-bills',
  crypto: 'No reliable long-run estimate exists',
  lifeInsurance: 'ACPR: French euro funds paid 2.63% in 2025, net of fees, minus 2% inflation',
  tradingDrag:
    'Barber & Odean (2001), Boys Will Be Boys: 0.078 pp monthly difference, rounded to 0.94 pp annually. Applying US stock data to crypto is an assumption',
  pensionReturn: 'OECD Pensions at a Glance 2025: funded pensions, base case',
  cashBuffer: 'Fixed illustration, not a recommended allocation',
  passiveShare:
    'ESMA 2025 costs and performance report: passive funds and ETFs were 41% of equity funds (4Q24)',
  fundCosts:
    'ESMA 2025 costs and performance report (MR-CP.14): ongoing costs of equity UCITS in 2024, ETFs 0.21% vs active funds 1.28% a year',
} as const

/** Yearly ongoing costs of equity funds in 2024 (ESMA 2025, MR-CP.14), shown in "Your plan". */
export const FUND_COSTS = { indexFund: 0.0021, activeFund: 0.0128 } as const

/** Share of equity funds that are passive (index funds and ETFs), ESMA 2025: 41% in 4Q24. */
export const PASSIVE_FUND_SHARE = 0.41
