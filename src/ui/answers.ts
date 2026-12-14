/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import type { CountryCode, GardenOption } from '../data'
import {
  netMonthly,
  savingsShare,
  splitFromWeights,
  type HerInputs,
  type LifeEvent,
} from '../engine'

export interface Answers {
  age: number
  country: CountryCode
  grossSalary: number
  /** Euros put aside each month from net pay. */
  monthlySavings: number
  weights: Partial<Record<GardenOption, number>>
  italyTfrToFund?: boolean
}

export const DEFAULT_ANSWERS: Answers = {
  age: 30,
  country: 'NL',
  grossSalary: 40_000,
  monthlySavings: 300,
  weights: { cash: 6, indexFund: 4 },
}

// Both form submissions and earlier saved sessions use whole euros.
const wholeEuros = (value: number) => (Number.isSafeInteger(value) && value >= 0 ? value : 0)
export function validatedAnswers(a: Answers): Answers {
  const grossSalary = Math.min(150_000, wholeEuros(a.grossSalary))
  const monthlySavings = Math.min(
    wholeEuros(a.monthlySavings),
    Math.floor(netMonthly(grossSalary, a.country)),
  )
  return { ...a, grossSalary, monthlySavings }
}

// Accept whole euros and correctly grouped thousands. Never turn -5 or 1.50 into 5 or 150.
export function parseEuros(raw: string) {
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw.trim())) return null
  const n = Number(raw.replace(/,/g, ''))
  return Number.isSafeInteger(n) ? n : null
}

/** Her answers and life events as engine inputs (shared by the garden and the planner). */
export const toInputs = (raw: Answers, events: LifeEvent[]): HerInputs => {
  const answers = validatedAnswers(raw)
  return {
    age: answers.age,
    country: answers.country,
    grossSalary: answers.grossSalary,
    savingsRate: savingsShare(answers.monthlySavings, answers.grossSalary, answers.country),
    split: splitFromWeights(answers.weights),
    startYear: new Date().getFullYear(),
    events,
    italyTfrToFund: answers.italyTfrToFund,
  }
}

/** Simulation answers saved locally between visits. */
export interface Session {
  answers: Answers
  events: LifeEvent[]
  /** She opened her plan: next visit starts on the Planner. */
  planner: boolean
}

const SESSION_KEY = 'plant-it-session-v1'

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const session = JSON.parse(raw) as Session
    return { ...session, answers: validatedAnswers(session.answers) }
  } catch {
    return null
  }
}

export function saveSession(s: Session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(s))
  } catch {
    /* private window: nothing is remembered */
  }
}
