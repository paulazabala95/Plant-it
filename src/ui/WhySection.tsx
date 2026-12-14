/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { defaultsFor, type Breakdown, type Factor, type HerInputs } from '../engine'
import { signedMoney, pct } from './format'
import { SourceNote } from './SourceNote'
import { factorSources } from './sources'

export function WhySection({ inputs, r }: { inputs: HerInputs; r: Breakdown }) {
  const c = defaultsFor(inputs.country)
  const sources = factorSources(c)
  const explain: Record<Factor, string> = {
    payGap: 'Starting pay difference',
    promotions: 'Promotion rates',
    childPenalty: 'Parental leave and child-related earnings',
    partTime: 'Part-time work',
    careerBreak: 'Career breaks',
    investMix: 'Investment mix',
    tradingDrag: 'Trading costs in the twin’s garden',
  }
  const factors = Object.keys(explain) as Factor[]
  return (
    <section id="attribution" tabIndex={-1} className="stack">
      <h2 className="display m">What shaped the difference?</h2>
      <p>
        At retirement, the twin’s garden minus yours is <b>{signedMoney(r.gap)}</b> in today’s
        euros, excluding pensions. Positive amounts increase this difference. Negative amounts
        offset it, even when your garden is larger.
      </p>
      <p>
        Shapley attribution averages each factor’s effect across every order of adding the seven
        factors. It explains this simulation. It cannot establish real-world causes or assign blame.
        Income, care and access can shape investment patterns.
      </p>
      <div className="gardens">
        <div className="card pink" style={{ padding: 14 }}>
          <p className="eyebrow">Structural conditions</p>
          <b>{signedMoney(r.structural)}</b>
        </div>
        <div className="card lime" style={{ padding: 14 }}>
          <p className="eyebrow">Investment and trading patterns</p>
          <b>{signedMoney(r.choice)}</b>
        </div>
      </div>
      <p>
        Amounts are rounded separately. Your example starts at {pct(inputs.savingsRate, 1)} of
        estimated take-home pay. Contributions change with earnings.
      </p>
      <div className="stack">
        {factors.map((f) => (
          <div key={f} className="assumption">
            <div className="row between">
              <b>{explain[f]}</b>
              <b>{signedMoney(r.factors[f])}</b>
            </div>
            <p>
              {r.factors[f] > 0
                ? 'Increases the difference'
                : r.factors[f] < 0
                  ? 'Offsets the difference'
                  : 'No effect in this example'}
            </p>
            {sources[f] ? (
              <SourceNote sources={sources[f]} />
            ) : (
              <p className="source">Depends on the life events in your example.</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
