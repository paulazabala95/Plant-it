/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { CountryCode } from '../data'
import { defaultsFor } from '../engine'
import { pct } from './format'

/** Positive, practical framing for anyone planning a baby. Things to consider, not advice. */
export function BabyPlanning({ country }: { country: CountryCode }) {
  const c = defaultsFor(country)
  const leave = c.maternityLeave.value
  const partner = c.partnerLeave.value
  return (
    <section className="card pink-soft stack">
      <p className="eyebrow">Planning a baby?</p>
      <h3 className="display m">Your garden can keep growing.</h3>
      <ul className="tips">
        <li>
          <b>Leave example.</b> The {c.name} model uses {leave.weeks} weeks of paid maternity leave
          at{' '}
          {leave.paymentRate >= 1
            ? 'full pay (up to a cap)'
            : `about ${pct(leave.paymentRate)} of your pay`}
          .
        </li>
        <li>
          <b>Care takes time.</b> A pause in contributions can change the garden. Existing seeds can
          still gain or lose value.
        </li>
        <li>
          <b>Partner leave.</b> The example assumes {partner.weeks} weeks of paid leave
          {partner.paymentRate === undefined
            ? ''
            : partner.paymentRate >= 1
              ? ' at full pay'
              : ` at about ${pct(partner.paymentRate)} of pay`}
          . Actual eligibility varies.
        </li>
        <li>
          The model ends the earnings adjustment after {c.childPenalty.value.years} years.
          Individual experiences vary.
        </li>
      </ul>
    </section>
  )
}
