/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { Person } from './art'

const STEPS = [
  { n: 1, title: 'See', text: 'your savings grow as a garden' },
  { n: 2, title: 'Plan', text: 'what small changes do' },
  { n: 3, title: 'Learn', text: 'with a checklist at your own pace' },
]

/** The first screen: the hook, what she'll get (See, Plan, Act) and one main action. */
export function Welcome({
  onStart,
  onContinue,
}: {
  onStart: () => void
  /** Shown when she already made a plan on this device. */
  onContinue?: () => void
}) {
  return (
    <section className="sheet-card welcome">
      <h1>Have you ever pictured your life with, and without, investing?</h1>
      <svg viewBox="-170 -350 640 380" className="twins" aria-hidden>
        <Person kind="her" hair="#3B2A2A" glasses={false} baby={false} mood="happy" />
        <g transform="translate(300 0)">
          <Person kind="twin" hair="#4A3426" glasses={false} baby={false} mood="happy" />
        </g>
      </svg>
      <p className="lead">
        Meet your <b>imaginary twin brother</b>. You both save the same share of pay. Explore how
        different pay, care and investment patterns could shape two gardens.
      </p>

      <p className="welcome-garden">
        Your garden is your savings. <b>Every euro you save is a seed.</b>
      </p>

      <ol className="welcome-steps" aria-label="What you'll do">
        {STEPS.map((s) => (
          <li key={s.n}>
            <span className="welcome-step-n" aria-hidden>
              {s.n}
            </span>
            <span>
              <b>{s.title}</b> {s.text}
            </span>
          </li>
        ))}
      </ol>

      <div className="welcome-actions">
        <button className="btn" onClick={onStart}>
          Show me the difference
        </button>
        <p className="muted">
          Try fictional figures. This browser remembers your answers and goals on this device.
        </p>
        {onContinue && (
          <button className="ask back" onClick={onContinue}>
            Continue learning
            <span className="ask-arrow" aria-hidden>
              →
            </span>
          </button>
        )}
      </div>
    </section>
  )
}
