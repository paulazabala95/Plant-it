/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { parseEuros } from './answers'
import { useMemo, useState } from 'react'
import { defaultsFor, goalPlan, type HerInputs } from '../engine'
import { compactMoney, money } from './format'
import { GOALS, type GoalKind } from './goals'
import { WhyLink } from './WhyLink'

/**
 * "Plan for something": she types how much she needs and when. The engine works out the monthly
 * amount (kept in a savings account, because it's needed soon) and what it costs her retirement
 * garden if it comes out of what she saves now.
 */
export function GoalPlanner({
  inputs,
  onAddBaby,
  onTryBreak,
  onSave,
}: {
  inputs: HerInputs
  onAddBaby: (age: number) => void
  onTryBreak: () => void
  /** Save this goal to her dashboard. */
  onSave?: (goal: { kind: GoalKind; amount: number; years: number }) => void
}) {
  const [kind, setKind] = useState<GoalKind>('home')
  const [amount, setAmount] = useState('')
  const [years, setYears] = useState(3)
  const c = defaultsFor(inputs.country)
  const value = parseEuros(amount) ?? 0
  const plan = useMemo(
    () => (value > 0 ? goalPlan(inputs, value, years) : null),
    [inputs, value, years],
  )
  const goal = GOALS.find((g) => g.kind === kind)!
  const atAge = inputs.age + years

  return (
    <div className="plan-card goal">
      <h3>Plan for something</h3>
      <p className="muted">
        This example uses a savings account for short-term goals. <WhyLink id="time" />
      </p>

      <div className="goal-chips" role="radiogroup" aria-label="What are you planning for?">
        {GOALS.map((g) => (
          <button
            key={g.kind}
            role="radio"
            aria-checked={kind === g.kind}
            className={`chip ${kind === g.kind ? 'on' : ''}`}
            onClick={() => setKind(g.kind)}
          >
            <span aria-hidden>{g.icon}</span> {g.label}
          </button>
        ))}
      </div>

      <div className="goal-inputs">
        <label htmlFor="goal-amount" className="goal-field">
          <span>
            {kind === 'home'
              ? 'How much do you need (deposit and buying costs)?'
              : 'How much do you need?'}
          </span>
          <span className="goal-money">
            €
            <input
              id="goal-amount"
              inputMode="numeric"
              placeholder="Type an amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </span>
        </label>
        <label htmlFor="goal-years" className="goal-field">
          <span>
            In <b>{years}</b> {years === 1 ? 'year' : 'years'} (at {atAge})
          </span>
          <input
            id="goal-years"
            type="range"
            min={1}
            max={10}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </label>
      </div>

      {!plan ? (
        <p className="goal-result muted">
          Enter a positive amount in whole euros to explore {goal.label.toLowerCase()}.
        </p>
      ) : (
        <div className="goal-result">
          <p className="goal-big">
            This example assumes <b>{money(plan.monthly)}</b> a month for {years}{' '}
            {years === 1 ? 'year' : 'years'}.
          </p>
          {plan.shortfall > 0 ? (
            <p className="bad">
              That's {money(plan.shortfall)} more than the {money(plan.currentMonthly)} you save
              now. Try a different timeline or amount.
            </p>
          ) : (
            <p>
              If it comes out of your {money(plan.currentMonthly)} a month, your retirement garden
              could be about <b>{compactMoney(plan.retirementCost)}</b> smaller. This comparison
              uses the illustrative fund mix and a share of changing pay.
            </p>
          )}
          {kind === 'home' && <p className="muted">Upfront costs vary by country and lender.</p>}
          {kind === 'baby' && (
            <p className="goal-action">
              The {c.name} example uses {c.maternityLeave.value.weeks} weeks of paid leave.{' '}
              <button className="inline-link" onClick={() => onAddBaby(atAge)}>
                Add a baby at {atAge} to your garden
              </button>
            </p>
          )}
          {kind === 'break' && (
            <p className="goal-action">
              In this model a break pauses new pension contributions.{' '}
              <button className="inline-link" onClick={onTryBreak}>
                Try a career break in Life happens
              </button>
            </p>
          )}
          {onSave && (
            <button
              className="btn small"
              onClick={() => {
                onSave({ kind, amount: value, years })
                setAmount('')
              }}
            >
              Save this goal
            </button>
          )}
        </div>
      )}
    </div>
  )
}
