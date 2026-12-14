/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import {
  COUNTRIES,
  DEFAULT_CASH_BUFFER,
  EU,
  GARDEN_OPTIONS,
  PASSIVE_FUND_SHARE,
  PENSION_REAL_RETURN,
  REAL_RETURNS,
  RECOMMENDED_OPTIONS,
  TWIN_TRADING_DRAG,
  type CountryDefaults,
  type Region,
} from '../data'
import type { LifeEvent, Profile, Split } from './types'

/** The five onboarding answers (+ the Italy TFR question) and the cards she placed. */
export interface HerInputs {
  age: number
  country: Region
  /** Gross yearly salary, full-time. */
  grossSalary: number
  /** Share of estimated net pay saved each month. */
  savingsRate: number
  split: Split
  /** Current calendar year, passed in by the UI. */
  startYear: number
  events?: LifeEvent[]
  /** Italy only: does her TFR go to a pension fund? */
  italyTfrToFund?: boolean
  /** Fund example greenhouse buffer, default 10%. */
  cashBuffer?: number
}

export const defaultsFor = (region: Region): CountryDefaults =>
  region === 'EU' ? EU : COUNTRIES[region]

/** Her today: her own inputs with her country's defaults for women. */
export function herProfile(inputs: HerInputs): Profile {
  const c = defaultsFor(inputs.country)
  const pension =
    inputs.italyTfrToFund && c.optionalPensionFund
      ? c.optionalPensionFund.value
      : c.investedPension.value
  return {
    startAge: inputs.age,
    retirementAge: c.retirementAge.value,
    startYear: inputs.startYear,
    annualSalary: inputs.grossSalary,
    savingsRate: Number.isFinite(inputs.savingsRate)
      ? Math.max(0, Math.min(1, inputs.savingsRate))
      : 0,
    tax: c.netPayTax.value,
    split: inputs.split,
    realWageGrowth: c.realWageGrowth.value,
    promotionRate: c.promotionRate.value.women,
    promotionRaise: c.promotionRaise.value,
    events: inputs.events ?? [],
    childPenalty: c.childPenalty.value.drop,
    childPenaltyYears: c.childPenalty.value.years,
    maternityLeave: c.maternityLeave.value,
    pension,
    tradingDrag: 0,
    returns: REAL_RETURNS,
    pensionReturn: PENSION_REAL_RETURN,
  }
}

/**
 * How a typical man in the country saves: the country's typical household mix (ECB HFCS) with
 * funds split into index and active (ESMA passive share), then the men's investing gap moved
 * from deposits into index funds. The same whatever she picks.
 */
export function typicalManSplit(region: Region): Split {
  const c = defaultsFor(region)
  const m = c.typicalMix.value
  const shift = Math.min(c.twinInvestShift.value, m.deposits)
  const split = Object.fromEntries(GARDEN_OPTIONS.map((o) => [o, 0])) as Split
  split.greenhouse = m.deposits - shift
  split.indexFund = m.mutualFunds * PASSIVE_FUND_SHARE + shift
  split.activeFund = m.mutualFunds * (1 - PASSIVE_FUND_SHARE)
  split.governmentBonds = m.bonds
  split.singleStocks = m.listedShares
  split.lifeInsurance = m.lifeAndPension
  return split
}

/**
 * Illustrative fund mix: a greenhouse buffer, the rest across the eligible funds she chose
 * (in her proportions), or the index fund if she chose none.
 */
export function bestSplit(split: Split, buffer: number): Split {
  const chosen = RECOMMENDED_OPTIONS.filter((o) => split[o] > 0)
  const weights = chosen.length > 0 ? chosen : (['indexFund'] as const)
  const totalWeight = chosen.reduce((sum, o) => sum + split[o], 0)
  const best = Object.fromEntries(Object.keys(split).map((o) => [o, 0])) as Split
  best.greenhouse = buffer
  for (const o of weights) {
    best[o] = (1 - buffer) * (chosen.length > 0 ? split[o] / totalWeight : 1)
  }
  return best
}

/**
 * Each factor turns her value into the twin's for one difference between them.
 * Factors touch separate fields and are idempotent, so any subset can be applied in any order
 * (needed for the Shapley breakdown).
 */
export const FACTORS = {
  // Structural
  payGap: (p: Profile, i: HerInputs): Profile => ({
    ...p,
    annualSalary: i.grossSalary / (1 - defaultsFor(i.country).samePayGap.value),
  }),
  promotions: (p: Profile, i: HerInputs): Profile => ({
    ...p,
    promotionRate: defaultsFor(i.country).promotionRate.value.men,
  }),
  childPenalty: (p: Profile, i: HerInputs): Profile => ({
    ...p,
    childPenalty: -defaultsFor(i.country).fatherhoodPremium.value,
    maternityLeave: { weeks: 0, paymentRate: 1 },
  }),
  partTime: (p: Profile): Profile => ({
    ...p,
    events: p.events.filter((e) => e.kind !== 'partTime'),
  }),
  careerBreak: (p: Profile): Profile => ({
    ...p,
    events: p.events.filter((e) => e.kind !== 'careerBreak'),
  }),
  // Choice
  investMix: (p: Profile, i: HerInputs): Profile => ({ ...p, split: typicalManSplit(i.country) }),
  tradingDrag: (p: Profile): Profile => ({ ...p, tradingDrag: TWIN_TRADING_DRAG }),
}

export type Factor = keyof typeof FACTORS

export const STRUCTURAL_FACTORS: readonly Factor[] = [
  'payGap',
  'promotions',
  'childPenalty',
  'partTime',
  'careerBreak',
]
export const CHOICE_FACTORS: readonly Factor[] = ['investMix', 'tradingDrag']
export const ALL_FACTORS: readonly Factor[] = [...STRUCTURAL_FACTORS, ...CHOICE_FACTORS]

export const applyFactors = (p: Profile, factors: Iterable<Factor>, i: HerInputs): Profile =>
  [...factors].reduce((acc, f) => FACTORS[f](acc, i), p)

/** Her identical male twin: her life with every factor switched to the male value. */
export const twinProfile = (inputs: HerInputs): Profile =>
  applyFactors(herProfile(inputs), ALL_FACTORS, inputs)

/** Not investing: the same savings, all kept in a savings account. */
export const notInvesting = (inputs: HerInputs): Profile => ({
  ...herProfile(inputs),
  split: { ...(Object.fromEntries(GARDEN_OPTIONS.map((o) => [o, 0])) as Split), greenhouse: 1 },
})

/** Illustrative fund scenario. The historical function name does not imply suitability. */
export const atHerBest = (inputs: HerInputs): Profile => ({
  ...herProfile(inputs),
  split: bestSplit(inputs.split, inputs.cashBuffer ?? DEFAULT_CASH_BUFFER),
  tradingDrag: 0,
})

/**
 * Level the field: both use her "at her best" mix and no structural factor applies, so the
 * only remaining difference is the twin's overtrading drag. Her best mix holds no single stocks
 * or crypto, so the drag costs nothing and both gardens end equal.
 */
export function levelTheField(inputs: HerInputs): { her: Profile; twin: Profile } {
  const her = applyFactors(atHerBest(inputs), STRUCTURAL_FACTORS, inputs)
  return { her, twin: FACTORS.tradingDrag(her) }
}

/** Turns relative weights per option into a split that sums to 1. */
export function splitFromWeights(weights: Partial<Split>): Split {
  const split = Object.fromEntries(Object.keys(REAL_RETURNS).map((o) => [o, 0])) as Split
  const total = Object.values(weights).reduce((s, w) => s + (w ?? 0), 0)
  if (total <= 0) return { ...split, cash: 1 }
  for (const [o, w] of Object.entries(weights)) split[o as keyof Split] = (w ?? 0) / total
  return split
}

/** Share of savings that is invested (everything except cash and savings accounts). */
export const investedShare = (split: Split): number => 1 - split.cash - split.greenhouse
