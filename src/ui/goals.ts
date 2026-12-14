/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
// Her saved goals (a home, a baby, time off...), kept on her device.

export type GoalKind = 'home' | 'baby' | 'break' | 'studies' | 'business' | 'other'

export const GOALS: { kind: GoalKind; label: string; icon: string }[] = [
  { kind: 'home', label: 'A home', icon: '🏡' },
  { kind: 'baby', label: 'A baby', icon: '🍼' },
  { kind: 'break', label: 'Time off', icon: '🌴' },
  { kind: 'studies', label: 'Studies', icon: '🎓' },
  { kind: 'business', label: 'My own business', icon: '💡' },
  { kind: 'other', label: 'Something else', icon: '✨' },
]

export interface SavedGoal {
  id: string
  kind: GoalKind
  amount: number
  years: number
  /** When she saved it (YYYY-MM-DD), so "in 3 years" stays the same date. */
  created: string
}

const KEY = 'plant-it-goals-v1'

export function loadGoals(): SavedGoal[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as SavedGoal[]
  } catch {
    return []
  }
}

export function saveGoals(goals: SavedGoal[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(goals))
  } catch {
    /* private window: goals aren't remembered */
  }
}

export const goalLook = (kind: GoalKind) => GOALS.find((g) => g.kind === kind)!
