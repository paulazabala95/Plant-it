/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  eventImpact,
  gardenGap,
  goalPlan,
  investMore,
  netMonthly,
  simulate,
  atHerBest,
  waitingCost,
  herProfile,
  splitFromWeights,
} from '../engine'
import { DEFAULT_ANSWERS, validatedAnswers, toInputs, parseEuros } from './answers'
import { gardenScenario } from './gardenScenario'
import { signedMoney } from './format'
import { WhySection } from './WhySection'
import { buildActions } from './planModel'

const base = toInputs(DEFAULT_ANSWERS, [])
describe('whole euros and available income', () => {
  it('distinguishes zero from missing, signed, fractional and unsafe amounts', () => {
    expect(parseEuros('0')).toBe(0)
    expect(parseEuros('40,000')).toBe(40000)
    for (const s of ['', '-1', '1.50', '1,50', 'Infinity', '9007199254740992'])
      expect(parseEuros(s)).toBeNull()
  })
  it('keeps the zero-pay journey finite including a goal and delay', () => {
    const a = validatedAnswers({ ...DEFAULT_ANSWERS, grossSalary: 0 })
    expect(a.monthlySavings).toBe(0)
    const i = toInputs(a, [])
    expect(investMore(i, 50)).toEqual({ savings: 0, extra: 0, appliedMonthly: 0 })
    expect(waitingCost(i, 5).savings).toBe(0)
    const goal = goalPlan(i, 500, 2)
    expect(goal.retirementCost).toBe(0)
    expect(goal.shortfall).toBeCloseTo(goal.monthly)
    expect(gardenScenario(i, 'today').why.gap).toBe(0)
  })
  it('bounds restored savings and extra contributions using the same pay', () => {
    const net = netMonthly(base.grossSalary, base.country)
    const a = validatedAnswers({ ...DEFAULT_ANSWERS, monthlySavings: 99999 })
    expect(a.monthlySavings).toBe(Math.floor(net))
    expect(toInputs(a, []).savingsRate).toBeCloseTo(Math.floor(net) / net)
    const i = { ...base, savingsRate: (net - 7) / net }
    const more = investMore(i, 50)
    expect(more.appliedMonthly).toBe(7)
    expect(more.savings).toBeCloseTo(simulate({ ...atHerBest(i), savingsRate: 1 }).final.savings)
    expect(investMore({ ...base, savingsRate: 1 }, 50).extra).toBe(0)
    expect(investMore(base, Infinity).extra).toBe(0)
  })
  it('does not turn a salary or an allocation into a personalised checklist', () => {
    expect(buildActions(base)).toEqual(buildActions({ ...base, grossSalary: 0, savingsRate: 0 }))
  })
})

describe('garden and signed explanation', () => {
  it.each(['none', 'today', 'investing'] as const)(
    'uses the %s allocation throughout',
    (scenario) => {
      const event = { kind: 'careerBreak' as const, fromAge: 40, years: 2 }
      const i = { ...base, events: [event] }
      const { active, her, twin, why } = gardenScenario(i, scenario)
      const expected =
        scenario === 'none'
          ? splitFromWeights({ greenhouse: 1 })
          : scenario === 'today'
            ? i.split
            : atHerBest(i).split
      expect(active.split).toEqual(expected)
      expect(her.final.savings).toBeCloseTo(
        simulate(herProfile({ ...i, split: expected })).final.savings,
      )
      expect(why.gap).toBeCloseTo(gardenGap(her, twin), 6)
      expect(eventImpact(active, event).savings).toBeCloseTo(
        gardenScenario(base, scenario).her.final.savings - her.final.savings,
      )
      const html = renderToStaticMarkup(createElement(WhySection, { inputs: active, r: why }))
      expect(html).toContain('Investment and trading patterns')
      for (const n of [why.gap, why.structural, why.choice, ...Object.values(why.factors)])
        expect(html).toContain(signedMoney(n))
      expect(html).toContain('Offsets the difference')
      expect(html).toContain('Increases the difference')
      expect(html).not.toContain('Your choices')
    },
  )
  it('preserves offsets even when the net effect is zero', () => {
    const { active, why } = gardenScenario(base, 'today')
    const r = {
      ...why,
      gap: 0,
      structural: 150,
      choice: -150,
      factors: { ...why.factors, payGap: 150, promotions: 0, investMix: -150, tradingDrag: 0 },
    }
    const html = renderToStaticMarkup(createElement(WhySection, { inputs: active, r }))
    expect(html).toContain('+€150.00')
    expect(html).toContain('-€150.00')
    expect(signedMoney(-0.001)).toContain('−')
  })
})
