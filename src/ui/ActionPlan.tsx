/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { useEffect, useMemo, useState } from 'react'
import { PUBLIC_CLIENT, type ClientConfig } from '../data'
import type { HerInputs } from '../engine'
import { dueLabel, formatDay, fromISO, toICS, toISO, type CalendarItem } from './planDates'
import {
  buildActions,
  loadPlan,
  newPlan,
  savePlan,
  suggestedDue,
  summarize,
  type Action,
  type ItemState,
  type PlanState,
} from './planModel'
import { WhyLink } from './WhyLink'

const JOIN_URL = `${import.meta.env.BASE_URL}join/`

/**
 * Her action plan: each step has a due date and a status (to do, done, not for me).
 * Saved on her device only. Educational: what to check, never which product to buy.
 */
export function ActionPlan({
  inputs,

  client = PUBLIC_CLIENT,
}: {
  inputs: HerInputs

  client?: ClientConfig
}) {
  const actions = useMemo(() => buildActions(inputs, client), [inputs, client])

  const today = useMemo(() => new Date(), [])
  const [plan, setPlan] = useState<PlanState>(() => loadPlan() ?? newPlan(actions, today))
  const [tab, setTab] = useState<'next' | 'done' | 'later'>('next')
  const [editing, setEditing] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => savePlan(plan), [plan])

  const update = (id: string, patch: Partial<ItemState>) =>
    setPlan((p) => ({
      ...p,
      items: { ...p.items, [id]: { ...stateOfId(p, id), ...patch } },
    }))
  const stateOfId = (p: PlanState, id: string) =>
    p.items[id] ?? stateOf(actions.find((a) => a.id === id)!)

  const setPayday = (day: number | null) =>
    setPlan((p) => {
      const items = { ...p.items }
      for (const a of actions.filter((x) => x.timing === 'payday')) {
        const s = items[a.id] ?? stateOf(a)
        if (s.status === 'todo' && !s.custom)
          items[a.id] = { ...s, due: suggestedDue('payday', today, day) }
      }
      return { ...p, payday: day, items }
    })

  const { stateOf, counted, doneCount, nextUp, later, done, next } = summarize(plan, actions, today)
  const lists = { next: nextUp, later, done }

  const calendarItem = (a: Action): CalendarItem => ({
    id: a.id,
    title: `Plant It: ${a.title}`,
    description: [a.detail, 'Your Plant It learning checklist. Education, not financial advice.']
      .filter(Boolean)
      .join('\n'),
    due: stateOf(a).due!,
    yearly: a.yearly,
  })

  const downloadICS = (items: Action[], name: string) => {
    const ics = toICS(items.filter((a) => stateOf(a).due).map(calendarItem), new Date())
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const asMarkdown = () =>
    [
      '# My Plant It learning checklist',
      '',
      ...actions
        .filter((a) => stateOf(a).status !== 'skip')
        .map((a) => {
          const s = stateOf(a)
          const when =
            s.status === 'done'
              ? s.doneAt && ` (done ${formatDay(fromISO(s.doneAt))})`
              : s.due && ` (due ${formatDay(fromISO(s.due))})`
          return `- [${s.status === 'done' ? 'x' : ' '}] ${a.title}${when ?? ''}`
        }),
      '',
      'Education, not financial advice. https://paulazabala95.github.io/Plant-it/',
    ].join('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asMarkdown())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const nextLabel = next && stateOf(next).due ? dueLabel(stateOf(next).due!, today) : null

  return (
    <section className="action-plan" aria-labelledby="action-plan-title">
      <header className="ap-head">
        <div className="ap-title-row">
          <h2 id="action-plan-title">Your learning checklist</h2>
          <p className="ap-count">
            <b>{doneCount}</b> of {counted.length} done
          </p>
        </div>
        <div
          className="ap-bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={counted.length}
          aria-valuenow={doneCount}
          aria-label="Steps done"
        >
          <span style={{ width: `${(doneCount / Math.max(1, counted.length)) * 100}%` }} />
        </div>
        {next ? (
          <p className={`ap-next ${nextLabel?.tone ?? ''}`}>
            <span className="ap-next-label">Next up</span>
            <span>
              {next.title}
              {nextLabel && <b> · {nextLabel.text}</b>}
            </span>
          </p>
        ) : (
          <p className="ap-next done">
            <span className="ap-next-label">All done 🌱</span>
            <span>Revisit the examples whenever you like.</span>
          </p>
        )}
      </header>

      {plan.payday === undefined ? (
        <div className="ap-payday">
          <label htmlFor="payday">Optional monthly reminder day for learning</label>
          <div className="ap-payday-row">
            <select
              id="payday"
              defaultValue=""
              onChange={(e) => e.target.value && setPayday(Number(e.target.value))}
            >
              <option value="" disabled>
                Choose a day
              </option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <button className="btn small light" onClick={() => setPayday(null)}>
              Skip
            </button>
          </div>
        </div>
      ) : (
        <p className="ap-payday-set muted">
          {plan.payday ? `Reminder day ${plan.payday} of the month.` : 'No reminder day set.'}{' '}
          <button
            className="inline-link"
            onClick={() => setPlan((p) => ({ ...p, payday: undefined }))}
          >
            Change
          </button>
        </p>
      )}

      <div className="ap-tabs" role="tablist" aria-label="Your steps">
        {(
          [
            ['next', 'Next up', nextUp.length],
            ['done', 'Done', done.length],
            ['later', 'Later', later.length],
          ] as const
        ).map(([key, label, n]) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            className={`ap-tab ${tab === key ? 'on' : ''}`}
            onClick={() => setTab(key)}
          >
            {label} <span className="ap-tab-n">{n}</span>
          </button>
        ))}
      </div>

      <ul className="ap-list" role="tabpanel">
        {lists[tab].length === 0 && (
          <li className="ap-empty muted">
            {tab === 'next'
              ? 'Nothing due in the next month. Look in Later.'
              : tab === 'done'
                ? 'Tick a step when you have done it. It moves here.'
                : 'Nothing planned for later.'}
          </li>
        )}
        {lists[tab].map((a) => {
          const s = stateOf(a)
          const label = s.due ? dueLabel(s.due, today) : null
          return (
            <li key={a.id} className={`ap-item ${s.status}`}>
              <label className="ap-check" htmlFor={`ap-${a.id}`}>
                <input
                  id={`ap-${a.id}`}
                  type="checkbox"
                  checked={s.status === 'done'}
                  disabled={s.status === 'skip'}
                  onChange={(e) =>
                    update(
                      a.id,
                      e.target.checked
                        ? { status: 'done', doneAt: toISO(new Date()) }
                        : { status: 'todo', doneAt: undefined },
                    )
                  }
                />
                <span className="ap-title">{a.title}</span>
              </label>
              <div className="ap-meta">
                {s.status === 'done' && s.doneAt && (
                  <span className="ap-due done">Done {formatDay(fromISO(s.doneAt))}</span>
                )}
                {s.status === 'skip' && <span className="ap-due">Not for me</span>}
                {s.status === 'todo' &&
                  (label ? (
                    <span className={`ap-due ${label.tone}`}>{label.text}</span>
                  ) : (
                    <span className="ap-due">No date yet</span>
                  ))}
                {a.yearly && s.status === 'todo' && <span className="ap-due">every year</span>}
              </div>
              {a.detail && s.status === 'todo' && <p className="ap-detail">{a.detail}</p>}
              {a.link && s.status === 'todo' && (
                <a className="ap-link" href={a.link.url} target="_blank" rel="noopener">
                  {a.link.label} ↗
                </a>
              )}
              {editing === a.id && (
                <label className="ap-date" htmlFor={`ap-date-${a.id}`}>
                  <span>Due date</span>
                  <input
                    id={`ap-date-${a.id}`}
                    type="date"
                    min={toISO(today)}
                    value={s.due ?? ''}
                    onChange={(e) =>
                      e.target.value && update(a.id, { due: e.target.value, custom: true })
                    }
                  />
                  <button className="ap-action" onClick={() => setEditing(null)}>
                    Done
                  </button>
                </label>
              )}
              <div className="ap-actions">
                {s.status === 'todo' && (
                  <>
                    {s.due && (
                      <button
                        className="ap-action"
                        onClick={() => downloadICS([a], `plant-it-${a.id}.ics`)}
                      >
                        <span aria-hidden>📅</span> Add to calendar
                      </button>
                    )}
                    <button
                      className="ap-action"
                      onClick={() => setEditing(editing === a.id ? null : a.id)}
                    >
                      {s.due ? 'Change date' : 'Set a date'}
                    </button>
                    <button className="ap-action" onClick={() => update(a.id, { status: 'skip' })}>
                      Not for me
                    </button>
                  </>
                )}
                {s.status === 'skip' && (
                  <button className="ap-action" onClick={() => update(a.id, { status: 'todo' })}>
                    Undo
                  </button>
                )}
                {a.why && <WhyLink id={a.why} />}
              </div>
            </li>
          )
        })}
      </ul>

      <div className="ap-export">
        <button className="btn small" onClick={copy}>
          {copied ? 'Copied: paste it into Notion ✓' : 'Copy to Notion'}
        </button>
        <button
          className="btn small light"
          onClick={() =>
            downloadICS(
              actions.filter((a) => stateOf(a).status === 'todo'),
              'plant-it-plan.ics',
            )
          }
        >
          <span aria-hidden>📅</span> Add all to calendar
        </button>
        <a className="btn small light" href={JOIN_URL} target="_blank" rel="noopener">
          Email me reminders
        </a>
      </div>
      <p className="muted ap-note">Saved on this device only.</p>
    </section>
  )
}
