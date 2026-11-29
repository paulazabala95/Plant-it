// The action plan's data: the steps, their saved state and a summary. Shared by the
// action plan and the dashboard's "Next up" tile. Dates and wording only, no money maths.
import {
  DEFAULT_CASH_BUFFER,
  FUND_COSTS,
  PUBLIC_CLIENT,
  REGULATORS,
  type ClientConfig,
} from '../data'
import { amountsBySplit, atHerBest, defaultsFor, pensionRate, type HerInputs } from '../engine'
import { money, pct } from './format'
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

/** Her steps, worded with her own numbers and country. */
export function buildActions(
  inputs: HerInputs,
  monthly: number,
  client: ClientConfig = PUBLIC_CLIENT,
): Action[] {
  const c = defaultsFor(inputs.country)
  const regulator = REGULATORS[inputs.country]
  const amounts = amountsBySplit(monthly, atHerBest(inputs).split)
  const buffer = amounts.cash + amounts.greenhouse
  const invest = monthly - buffer
  const pensionNow = pensionRate(
    inputs.italyTfrToFund && c.optionalPensionFund
      ? c.optionalPensionFund.value
      : c.investedPension.value,
    inputs.startYear,
  )

  return [
    { id: 'seen', title: 'See what not investing costs you', timing: 'done' },
    ...(monthly > 0
      ? [
          {
            id: 'saving',
            title: `Save every month (you put aside ${money(monthly)})`,
            timing: 'done' as const,
          },
        ]
      : []),
    {
      id: 'pension',
      title:
        pensionNow > 0
          ? 'Ask how your workplace pension is invested, and whether you can add to it'
          : 'Ask your employer whether they offer a workplace pension',
      detail:
        pensionNow > 0
          ? `About ${pct(pensionNow, 1)} of your pay already goes in (${c.inName ?? c.name}).`
          : undefined,
      why: 'automate',
      timing: 'week',
    },
    {
      id: 'compare',
      title: 'Compare three places to invest: your bank, an online broker and a robo-adviser',
      detail: client.whereToStart.text,
      why: 'low-costs',
      timing: 'week',
    },
    {
      id: 'regulated',
      title: `Check the one you pick is authorised by ${regulator.name}`,
      link: { label: regulator.url.replace('https://', ''), url: regulator.url },
      why: 'education',
      timing: 'week',
    },
    {
      id: 'fund',
      title: 'Choose a broad, low-cost index fund or ETF',
      detail: `Index funds and ETFs cost about ${pct(FUND_COSTS.indexFund, 2)} a year in 2024, against ${pct(FUND_COSTS.activeFund, 2)} for active funds.`,
      why: 'spread',
      timing: 'twoWeeks',
    },
    {
      id: 'buffer',
      title: `Keep a buffer: about ${money(buffer)} a month stays in a savings account`,
      detail: `That's ${pct(DEFAULT_CASH_BUFFER)} of what you save, for surprises.`,
      why: 'buffer',
      timing: 'payday',
    },
    {
      id: 'plan',
      title: `Set up your ${money(invest)} monthly plan on payday`,
      why: 'automate',
      timing: 'payday',
    },
    {
      id: 'review',
      title: 'Yearly check-up: raise your plan when your pay rises',
      why: 'start-early',
      timing: 'year',
      yearly: true,
    },
    {
      id: 'baby',
      title: `Planning a baby? Know your leave (${c.maternityLeave.value.weeks} weeks) and build a buffer first`,
      why: 'time',
      timing: 'someday',
    },
    {
      id: 'keep-planting',
      title: 'Going part-time or taking a break? Keep planting, even a little',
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
