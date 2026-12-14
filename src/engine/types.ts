/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { GardenOption, PensionStep, TaxPoint } from '../data'

export type { GardenOption }

export type Split = Record<GardenOption, number>

/** Something that happens in her life, placed on the timeline with an event card. */
export type LifeEvent =
  | { kind: 'child'; age: number }
  | { kind: 'partTime'; fromAge: number; toAge: number; hoursShare: number }
  | { kind: 'careerBreak'; fromAge: number; years: number }

/** Everything the simulation needs for one person. All money in today's euros. */
export interface Profile {
  startAge: number
  retirementAge: number
  /** Calendar year at startAge (passed in by the UI; the engine never reads the clock). */
  startYear: number
  /** Gross yearly salary at startAge, full-time. */
  annualSalary: number
  /** Share of net pay saved every month. */
  savingsRate: number
  /** Tax and employee contribution rates by gross pay, to turn gross into net (empty = none). */
  tax: TaxPoint[]
  /** How monthly savings are split across garden options (sums to 1). */
  split: Split
  realWageGrowth: number
  promotionRate: number
  promotionRaise: number
  events: LifeEvent[]
  /** Earnings drop after the first child (negative = premium). */
  childPenalty: number
  /** Years after the first birth the drop lasts (what the study measured). */
  childPenaltyYears: number
  maternityLeave: { weeks: number; paymentRate: number }
  /** Invested pension contributions, share of gross pay, by calendar year. */
  pension: PensionStep[]
  /** Extra yearly cost on traded options. */
  tradingDrag: number
  returns: Record<GardenOption, number>
  pensionReturn: number
  /** Saving window in months since startAge (optional): she saves only from / until these months. */
  saveFromMonth?: number
  saveUntilMonth?: number
}

/** Balances at one whole age, in today's euros. */
export interface YearPoint {
  age: number
  garden: Split
  /** Paid into each option so far, without growth. */
  paidIn: Split
  /** Invested pension pot (the retirement field). */
  retirement: number
  /** Paid into the retirement field so far, without growth. */
  retirementPaidIn: number
  /** Her own savings (all garden options), without the workplace pension. */
  savings: number
  /** Paid into her own savings so far, without growth. */
  savingsPaidIn: number
  /** Savings plus the workplace pension. */
  total: number
  /** Total paid in so far (savings + pension), without growth. */
  contributed: number
}

export interface Timeline {
  points: YearPoint[]
  final: YearPoint
}
