/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
// The action plan's data: the steps, their saved state and a summary. Shared by the
// action plan and the dashboard's "Next up" tile. Dates and wording only, no money maths.
import { PUBLIC_CLIENT, REGULATORS, type ClientConfig } from '../data'
import { defaultsFor, type HerInputs } from '../engine'

import { addDays, addYears, daysBetween, fromISO, nextPayday, toISO } from './planDates'

export type Timing = 'done' | 'week' | 'twoWeeks' | 'payday' | 'year' | 'someday'
export type Status = 'todo' | 'done' | 'skip'

export interface Action {
  id: string
  title: string
  detail?: string
  why?: string
  timing: Timing
  yearly?: boolean
  link?: { label: string; url: string }
}

export interface ItemState {
  due?: string
  status: Status
  doneAt?: string
  /** She picked the date herself: a new payday doesn't move it. */
  custom?: boolean
}

export interface PlanState {
  /** Day of the month she's paid; null = she skipped the question. */
  payday?: number | null
  created: string
  items: Record<string, ItemState>
}

const STORAGE_KEY = 'plant-it-plan-v1'
const SOON_DAYS = 30

export const loadPlan = (): PlanState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as PlanState) : null
  } catch {
    return null
  }
}

export const savePlan = (p: PlanState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    /* private window: the plan isn't remembered */
  }
}

/** The suggested due date for an action, from when the plan was made. */
export function suggestedDue(timing: Timing, created: Date, payday: number | null | undefined) {
  switch (timing) {
    case 'week':
      return toISO(addDays(created, 7))
    case 'twoWeeks':
      return toISO(addDays(created, 14))
    case 'payday':
      return toISO(payday ? nextPayday(addDays(created, 1), payday) : addDays(created, 14))
    case 'year':
      return toISO(addYears(created, 1))
    default:
      return undefined
  }
}

/** Educational questions. Dates are optional learning reminders. */
export function buildActions(inputs: HerInputs, client: ClientConfig = PUBLIC_CLIENT): Action[] {
  const c = defaultsFor(inputs.country)
  const regulator = REGULATORS[inputs.country]
  return [
    { id: 'seen', title: 'Explore two gardens side by side', timing: 'done' },
    {
      id: 'pension',
      title: 'How does a workplace pension differ from personal savings?',
      detail: `The ${c.name} example models funded pensions separately. Eligibility varies.`,
      timing: 'week',
    },
    {
      id: 'compare',
      title: 'How can fees change an example?',
      detail: client.whereToStart.text,
      why: 'low-costs',
      timing: 'week',
    },
    {
      id: 'regulated',
      title: `What does ${regulator.name} oversee?`,
      link: { label: regulator.name, url: regulator.url },
      why: 'education',
      timing: 'week',
    },
    { id: 'fund', title: 'What does diversification mean?', why: 'spread', timing: 'twoWeeks' },
    {
      id: 'buffer',
      title: 'How does access to savings affect a household?',
      why: 'buffer',
      timing: 'payday',
    },
    {
      id: 'plan',
      title: 'Compare two hypothetical contribution amounts',
      why: 'automate',
      timing: 'payday',
    },
    {
      id: 'review',
      title: 'Revisit how changing pay affects the garden',
      timing: 'year',
      yearly: true,
    },
    { id: 'baby', title: 'Explore parental leave in the model', why: 'time', timing: 'someday' },
    {
      id: 'keep-planting',
      title: 'What changes during a career break?',
      why: 'care-is-work',
      timing: 'someday',
    },
  ]
}

/** A new plan: real progress pre-ticked, suggested dates for the rest. */
export function newPlan(actions: Action[], today: Date): PlanState {
  const created = toISO(today)
  const items: Record<string, ItemState> = {}
  for (const a of actions) {
    items[a.id] =
      a.timing === 'done'
        ? { status: 'done', doneAt: created }
        : { status: 'todo', due: suggestedDue(a.timing, today, undefined) }
  }
  return { created, items }
}

/** The state of each step (steps added in later versions get one on first view). */
export const stateOfIn =
  (plan: PlanState) =>
  (a: Action): ItemState =>
    plan.items[a.id] ??
    (a.timing === 'done'
      ? { status: 'done', doneAt: plan.created }
      : { status: 'todo', due: suggestedDue(a.timing, fromISO(plan.created), plan.payday) })

/** What's done, what's next and what's later. */
export function summarize(plan: PlanState, actions: Action[], today: Date) {
  const stateOf = stateOfIn(plan)
  const counted = actions.filter((a) => stateOf(a).status !== 'skip' && a.timing !== 'someday')
  const doneCount = counted.filter((a) => stateOf(a).status === 'done').length
  const todo = actions
    .filter((a) => stateOf(a).status === 'todo')
    .sort((a, b) => (stateOf(a).due ?? '9999').localeCompare(stateOf(b).due ?? '9999'))
  const isSoon = (a: Action) => {
    const due = stateOf(a).due
    return !!due && daysBetween(today, fromISO(due)) <= SOON_DAYS
  }
  const nextUp = todo.filter(isSoon)
  const later = todo.filter((a) => !isSoon(a))
  const done = actions
    .filter((a) => stateOf(a).status !== 'todo')
    .sort((a, b) => (stateOf(b).doneAt ?? '').localeCompare(stateOf(a).doneAt ?? ''))
  const next = nextUp[0] ?? later.find((a) => stateOf(a).due)
  return { stateOf, counted, doneCount, nextUp, later, done, next }
}
