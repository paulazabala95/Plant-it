/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
/** Event the "How Plant It thinks" section listens for, to open a principle. */
export const PRINCIPLE_EVENT = 'plant-it:principle'

/** Opens a principle in "How Plant It thinks" and scrolls to it. */
export function showPrinciple(id: string) {
  window.dispatchEvent(new CustomEvent<string>(PRINCIPLE_EVENT, { detail: id }))
}
