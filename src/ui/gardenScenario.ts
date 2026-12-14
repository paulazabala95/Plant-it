import {
  atHerBest,
  breakdown,
  herProfile,
  notInvesting,
  simulate,
  twinProfile,
  type HerInputs,
} from '../engine'

export type Scenario = 'none' | 'today' | 'investing'

// Select the allocation once for the animation, event comparisons and explanation.
export function gardenScenario(inputs: HerInputs, scenario: Scenario) {
  const herP =
    scenario === 'none'
      ? notInvesting(inputs)
      : scenario === 'investing'
        ? atHerBest(inputs)
        : herProfile(inputs)
  const active = { ...inputs, split: herP.split }
  const twinP = twinProfile(active)
  return { active, herP, twinP, her: simulate(herP), twin: simulate(twinP), why: breakdown(active) }
}
