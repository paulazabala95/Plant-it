/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { useEffect, useMemo, useState } from 'react'
import {
  defaultsFor,
  goalPlan,
  investMore,
  notInvesting,
  simulate,
  type LifeEvent,
} from '../engine'
import { ActionPlan } from './ActionPlan'
import { GoalPlanner } from './GoalPlanner'
import { Principles } from './Principles'
import { WhatIf } from './WhatIf'
import { toInputs, type Answers } from './answers'
import { compactMoney, money } from './format'
import { goalLook, loadGoals, saveGoals, type SavedGoal } from './goals'
import { addYears, dueLabel, formatDay, fromISO, toISO } from './planDates'
import { buildActions, loadPlan, newPlan, savePlan, summarize } from './planModel'
import { PRINCIPLE_EVENT } from './showPrinciple'
import { useIsPhone } from './useIsPhone'

type View = 'home' | 'actions' | 'whatif' | 'goals' | 'learn'

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="nav-icon">
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const NAV: { key: View; label: string; short: string; icon: string }[] = [
  {
    key: 'home',
    label: 'Home',
    short: 'Home',
    icon: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  },
  {
    key: 'actions',
    label: 'Learning checklist',
    short: 'Plan',
    icon: 'M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11',
  },
  {
    key: 'whatif',
    label: 'What if',
    short: 'What if',
    icon: 'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',
  },
  {
    key: 'goals',
    label: 'Goals',
    short: 'Goals',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  },
  {
    key: 'learn',
    label: 'Learn',
    short: 'Learn',
    icon: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16',
  },
]

/** The Planner: a dashboard she comes back to. Home gives the overview; each tool opens on its own. */
export function Planner({
  answers,
  events,
  onGarden,
  onEdit,
  onAddBaby,
  onTryBreak,
}: {
  answers: Answers
  events: LifeEvent[]
  onGarden: () => void
  onEdit: () => void
  onAddBaby: (age: number) => void
  onTryBreak: () => void
}) {
  const phone = useIsPhone()
  const [view, setView] = useState<View>('home')
  const [learnId, setLearnId] = useState<string | undefined>()
  const [goals, setGoals] = useState<SavedGoal[]>(loadGoals)
  const inputs = useMemo(() => toInputs(answers, events), [answers, events])
  const c = defaultsFor(answers.country)
  const retire = Math.floor(c.retirementAge.value)
  const invested = useMemo(() => investMore(inputs, 0).savings, [inputs])
  const saved = useMemo(() => simulate(notInvesting(inputs)).final.savings, [inputs])
  const more = useMemo(() => investMore(inputs, 50), [inputs])
  const today = useMemo(() => new Date(), [])

  // The Next up tile reads the same plan the action plan edits.
  const actions = useMemo(() => buildActions(inputs), [inputs])
  const summary = useMemo(() => {
    if (view !== 'home') return null
    let plan = loadPlan()
    if (!plan) {
      plan = newPlan(actions, today)
      savePlan(plan)
    }
    return summarize(plan, actions, today)
  }, [view, actions, today])

  useEffect(() => saveGoals(goals), [goals])
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [view])

  // "Why?" links anywhere open the Learn tool on that principle.
  useEffect(() => {
    if (view === 'learn') return
    const onShow = (e: Event) => {
      setLearnId((e as CustomEvent<string>).detail)
      setView('learn')
    }
    window.addEventListener(PRINCIPLE_EVENT, onShow)
    return () => window.removeEventListener(PRINCIPLE_EVENT, onShow)
  }, [view])

  const go = (v: View) => {
    if (v === 'learn') setLearnId(undefined)
    setView(v)
  }

  const goalRows = goals.map((g) => ({ g, plan: goalPlan(inputs, g.amount, g.years) }))
  const next = summary?.next
  const nextDue = next && summary?.stateOf(next).due
  const nextLabel = nextDue ? dueLabel(nextDue, today) : null

  const home = (
    <div className="dash-home">
      <h1>Your learning garden</h1>
      <div className="tiles">
        <button className={`tile tile-next ${nextLabel?.tone ?? ''}`} onClick={() => go('actions')}>
          <span className="tile-label">Next up</span>
          {next ? (
            <>
              <span className="tile-title">{next.title}</span>
              {nextLabel && <span className={`ap-due ${nextLabel.tone}`}>{nextLabel.text}</span>}
            </>
          ) : (
            <span className="tile-title">All done 🌱</span>
          )}
          {summary && (
            <span className="tile-progress">
              <span className="ap-bar">
                <span
                  style={{
                    width: `${(summary.doneCount / Math.max(1, summary.counted.length)) * 100}%`,
                  }}
                />
              </span>
              <span>
                {summary.doneCount} of {summary.counted.length} done
              </span>
            </span>
          )}
        </button>

        <button className="tile tile-garden" onClick={onGarden}>
          <span className="tile-label">Example at {retire}</span>
          <span className="tile-big">{compactMoney(invested)}</span>
          <span className="tile-sub">
            in the fund example vs {compactMoney(saved)} in a savings account
          </span>
          <span className="tile-link">See my garden →</span>
        </button>

        <button className="tile tile-whatif" onClick={() => go('whatif')}>
          <span className="tile-label">What if</span>
          <span className="tile-title">{money(more.appliedMonthly)} extra initially</span>
          <span className="tile-big small">+{compactMoney(more.extra)}</span>
          <span className="tile-sub">by {retire}</span>
        </button>

        <button className="tile tile-goals" onClick={() => go('goals')}>
          <span className="tile-label">Goals</span>
          {goalRows.length === 0 ? (
            <span className="tile-sub">A home, a baby, time off: add a goal.</span>
          ) : (
            <span className="tile-goal-list">
              {goalRows.slice(0, 3).map(({ g, plan }) => (
                <span key={g.id} className="tile-goal">
                  <span aria-hidden>{goalLook(g.kind).icon}</span>
                  <span>{goalLook(g.kind).label}</span>
                  <b>{money(plan.monthly)}/month</b>
                </span>
              ))}
              {goalRows.length > 3 && <span className="tile-sub">+{goalRows.length - 3} more</span>}
            </span>
          )}
        </button>
      </div>
    </div>
  )

  const goalsView = (
    <div className="stack">
      <h1>Goals</h1>
      {goalRows.length > 0 && (
        <ul className="goal-list">
          {goalRows.map(({ g, plan }) => {
            const by = addYears(fromISO(g.created), g.years)
            return (
              <li key={g.id} className="goal-item">
                <span className="goal-icon" aria-hidden>
                  {goalLook(g.kind).icon}
                </span>
                <div className="goal-item-body">
                  <b>
                    {goalLook(g.kind).label}: {money(g.amount)}
                  </b>
                  <span className="muted">by {formatDay(by, today)}</span>
                  <span>
                    <b>{money(plan.monthly)}</b> a month in a savings account
                    {plan.shortfall > 0
                      ? `, ${money(plan.shortfall)} more than you save now`
                      : `, ${compactMoney(plan.retirementCost)} less in the fund example if it comes out of your savings`}
                  </span>
                </div>
                <button
                  className="ap-action"
                  onClick={() => setGoals(goals.filter((x) => x.id !== g.id))}
                  aria-label={`Remove ${goalLook(g.kind).label}`}
                >
                  Remove
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <GoalPlanner
        inputs={inputs}
        onAddBaby={onAddBaby}
        onTryBreak={onTryBreak}
        onSave={(goal) =>
          setGoals([
            ...goals,
            { ...goal, id: `${goal.kind}-${Date.now()}`, created: toISO(new Date()) },
          ])
        }
      />
    </div>
  )

  return (
    <div className="dash">
      {!phone && (
        <aside className="dash-side">
          <span className="logo">Plant it</span>
          <nav aria-label="Planner">
            {NAV.map((n) => (
              <button
                key={n.key}
                className={`dash-nav ${view === n.key ? 'on' : ''}`}
                aria-current={view === n.key ? 'page' : undefined}
                onClick={() => go(n.key)}
              >
                <Icon d={n.icon} />
                {n.label}
              </button>
            ))}
          </nav>
          <div className="dash-side-foot">
            <button className="dash-nav" onClick={onGarden}>
              <span aria-hidden className="nav-icon">
                ←
              </span>{' '}
              My garden
            </button>
            <button className="dash-nav" onClick={onEdit}>
              <span aria-hidden className="nav-icon">
                ✎
              </span>{' '}
              Edit answers
            </button>
          </div>
        </aside>
      )}

      <main className="dash-main">
        {phone && (
          <div className="dash-top">
            <span className="logo">Plant it</span>
            <span className="planner-links">
              <button className="edit-pill" onClick={onGarden}>
                <span aria-hidden>←</span> Garden
              </button>
              <button className="edit-pill" onClick={onEdit}>
                <span aria-hidden>✎</span> Edit
              </button>
            </span>
          </div>
        )}
        {view === 'home' && home}
        {view === 'actions' && (
          <section className="panel">
            <ActionPlan inputs={inputs} />
          </section>
        )}
        {view === 'whatif' && (
          <div className="stack">
            <h1>What if</h1>
            <WhatIf inputs={inputs} retire={retire} />
          </div>
        )}
        {view === 'goals' && goalsView}
        {view === 'learn' && (
          <section className="panel">
            <Principles key={learnId ?? 'all'} initialId={learnId} />
          </section>
        )}
      </main>

      {phone && (
        <nav className="dash-tabs" aria-label="Planner">
          {NAV.map((n) => (
            <button
              key={n.key}
              className={`dash-tab ${view === n.key ? 'on' : ''}`}
              aria-current={view === n.key ? 'page' : undefined}
              onClick={() => go(n.key)}
            >
              <Icon d={n.icon} />
              <span>{n.short}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
