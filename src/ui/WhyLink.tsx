/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { showPrinciple } from './showPrinciple'

/** A small "Why?" link to the principle behind a tip. */
export function WhyLink({ id }: { id: string }) {
  return (
    <button className="why-link" onClick={() => showPrinciple(id)}>
      Why?
    </button>
  )
}
