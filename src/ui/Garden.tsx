/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
import { useEffect, useMemo, useState } from 'react'
import {
  defaultsFor,
  eventImpact,
  gardenGap,
  investedShare,
  plantCounts,
  plantUnit,
  promotionAges,
  seedsBetween,
  type HerInputs,
  type LifeEvent,
  type Plot,
} from '../engine'
import { gardenScenario, type Scenario } from './gardenScenario'
import { lookAtAge } from '../themes'
import { Assumptions } from './Assumptions'
import { LifeIcon, PlotIcon } from './art'
import { BabyPlanning } from './BabyPlanning'
import { GardenKey } from './GardenKey'
import { SourceNote } from './SourceNote'
import { factorSources, type SourceLine } from './sources'
import { WhySection } from './WhySection'
import { World, type Side } from './World'
import { ageLabel, compactMoney, money, pct, signedMoney } from './format'
import { toInputs, type Answers } from './answers'
import { useIsPhone } from './useIsPhone'

type Phase = 'growing' | 'result'
type Kind = LifeEvent['kind']

const SCENARIOS: { key: Scenario; label: string; explain: string }[] = [
  {
    key: 'none',
    label: 'Not investing',
    explain: 'All your savings stay in a savings account. Nothing is invested.',
  },
  {
    key: 'today',
    label: 'Your mix today',
    explain: 'Your savings split exactly as you told us.',
  },
  {
    key: 'investing',
    label: 'Fund example',
    explain: 'One hypothetical mix uses 10% savings and 90% funds. Returns can fall.',
  },
]

const CARDS: { kind: Kind; title: string; text: string }[] = [
  { kind: 'child', title: 'A baby', text: 'You become a parent' },
  { kind: 'partTime', title: 'Part-time', text: 'Fewer days a week' },
  { kind: 'careerBreak', title: 'Career break', text: 'Time out, any reason' },
]

const describe = (e: LifeEvent) =>
  e.kind === 'child'
    ? `Baby at ${e.age}`
    : e.kind === 'partTime'
      ? `${Math.round(e.hoursShare * 5)} days a week, ${e.fromAge}–${e.toAge}`
      : `Break at ${e.fromAge}, ${e.years} yr`

const STEP_MS = 300
const HINT_KEY = 'plant-it-garden-hint-v1'

export function Garden({
  answers,
  events,
  setEvents,
  onEdit,
  onPlan,
  focusBreak = false,
}: {
  answers: Answers
  events: LifeEvent[]
  setEvents: (events: LifeEvent[]) => void
  onEdit: () => void
  onPlan: () => void
  /** Open the career-break card (when she comes from "Time off" in the planner). */
  focusBreak?: boolean
}) {
  const phone = useIsPhone()
  const [scenario, setScenario] = useState<Scenario>('none')
  const [picking, setPicking] = useState<Kind | null>(null)
  useEffect(() => {
    if (!focusBreak) return
    setPicking('careerBreak')
    const t = setTimeout(
      () => document.getElementById('life-happens')?.scrollIntoView({ behavior: 'smooth' }),
      300,
    )
    return () => clearTimeout(t)
  }, [focusBreak])
  const [days, setDays] = useState(4)
  const [length, setLength] = useState(2)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [phase, setPhase] = useState<Phase>('growing')
  // First visit on this device: explain how to read the garden before it grows.
  const [hint, setHint] = useState(() => {
    try {
      return !localStorage.getItem(HINT_KEY)
    } catch {
      return true
    }
  })
  const startGrowing = () => {
    setHint(false)
    try {
      localStorage.setItem(HINT_KEY, '1')
    } catch {
      /* private window: the hint may show again next time */
    }
  }
  const [showNumbers, setShowNumbers] = useState(false)
  // Phones: the reasons fold away behind "Why?" so the result card stays short.

  const inputs: HerInputs = useMemo(() => toInputs(answers, events), [answers, events])
  const c = defaultsFor(answers.country)
  const retirementAge = c.retirementAge.value

  const { active, herP, twinP, her, twin, why } = useMemo(
    () => gardenScenario(inputs, scenario),
    [inputs, scenario],
  )
  const last = her.points.length - 1

  // Replay the time-lapse whenever the scenario or the life events change.
  const replay = () => {
    setStep(0)
    setPhase('growing')
    setPlaying(true)
  }
  useEffect(replay, [events])

  useEffect(() => {
    if (!playing || hint) return
    if (step >= last) {
      setPlaying(false)
      // Straight to one result card: no automatic pop-ups.
      setPhase('result')
      return
    }
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS)
    return () => clearTimeout(t)
  }, [playing, hint, step, last, scenario, her, twin])

  // Reset the time-lapse in the same update, so the old result never flashes.
  function changeScenario(key: Scenario) {
    setScenario(key)

    replay()
  }
  // She moves between scenarios herself: nothing switches tab on its own.
  const pickTab = (key: Scenario) => changeScenario(key)

  const i = Math.min(step, last)
  const herNow = her.points[i]
  const twinNow = twin.points[i]
  const age = herNow.age
  const progress = last === 0 ? 1 : i / last
  const unit = plantUnit(Math.max(her.final.savings, twin.final.savings), 42)
  const herCounts = plantCounts(herNow, unit)
  const twinCounts = plantCounts(twinNow, unit)
  const plots = [
    ...new Set<Plot>(
      [...plantCounts(her.final, unit), ...plantCounts(twin.final, unit)].map((k) => k.plot),
    ),
  ]
  const gap = gardenGap(her, twin)
  const child = herP.events.find(
    (e): e is Extract<LifeEvent, { kind: 'child' }> => e.kind === 'child',
  )
  const babyYears = (a: number) =>
    !!child && a >= child.age && a < child.age + c.childPenalty.value.years
  const herPromos = promotionAges(answers.age, retirementAge, herP.promotionRate)
  const twinPromos = promotionAges(answers.age, retirementAge, twinP.promotionRate)
  const prev = i > 0 ? i - 1 : 0
  const herMood: Side['mood'] =
    !playing && phase !== 'growing'
      ? gap > 0
        ? 'worried'
        : 'beaming'
      : babyYears(age)
        ? 'flat'
        : 'happy'

  const herSide: Side = {
    counts: herCounts,
    ...lookAtAge(age, '#3B2A2A'),
    baby: babyYears(age),
    mood: herMood,
    label: 'You',
    value: compactMoney(herNow.savings),
    promoted: playing && herPromos.includes(Math.floor(age)),
    seeds: playing ? seedsBetween(her.points[prev], herNow, unit) : 0,
  }
  const twinSide: Side = {
    counts: twinCounts,
    ...lookAtAge(age, '#4A3426'),
    baby: babyYears(age),
    mood: 'happy',
    label: 'Your twin',
    value: compactMoney(twinNow.savings),
    promoted: playing && twinPromos.includes(Math.floor(age)),

    seeds: playing ? seedsBetween(twin.points[prev], twinNow, unit) : 0,
  }

  // "Why" tags, shown while the gardens grow on your path.
  const tags: {
    at: number
    title: string
    text: string
    choice?: boolean
    sources?: SourceLine[]
  }[] = []
  if (scenario !== 'investing') {
    const f = why.factors
    const src = factorSources(c)
    if (f.payGap > 0)
      tags.push({
        at: answers.age,
        title: 'Pay gap',
        text: `This model starts your pay ${pct(c.samePayGap.value, 1)} less. Fewer seeds every month, from day one.`,
        sources: src.payGap,
      })
    if (f.investMix !== 0)
      tags.push({
        at: answers.age + 1,
        title: 'Investing',
        text: `He invests ${pct(investedShare(twinP.split))} of his savings, using a proxy for ${c.inName ?? c.name}. Your example invests ${pct(investedShare(herP.split))}.`,
        choice: true,
        sources: src.investMix,
      })
    if (child && f.childPenalty > 0)
      tags.push({
        at: child.age,
        title: 'Motherhood penalty',
        text: `Baby at ${child.age}: the model applies a pay reduction of ${pct(c.childPenalty.value.drop)} for ${c.childPenalty.value.years} years. His doesn't change.`,
        sources: src.childPenalty,
      })
    if (f.promotions > 0 && twinPromos.length)
      tags.push({
        at: twinPromos[0],
        title: 'Promotions',
        text: `The model uses annual promotion rates (${pct(c.promotionRate.value.men, 1)} vs ${pct(c.promotionRate.value.women, 1)}).`,
        sources: src.promotions,
      })
    for (const e of herP.events) {
      if (e.kind === 'partTime')
        tags.push({
          at: e.fromAge,
          title: 'Part-time',
          text: `From ${e.fromAge}: you work ${Math.round(e.hoursShare * 5)} days a week, he stays full-time.`,
        })
      if (e.kind === 'careerBreak')
        tags.push({
          at: e.fromAge,
          title: 'Career break',
          text: `At ${e.fromAge}: no pay, no new seeds for ${e.years} ${e.years === 1 ? 'year' : 'years'}.`,
        })
    }
    tags.sort((a, b) => a.at - b.at)
  }
  const visibleTags = phase === 'growing' && !hint ? tags.filter((t) => age >= t.at) : []

  const amount = money(answers.monthlySavings)
  const headline = `In this example, your garden could reach ${compactMoney(her.final.savings)}.`
  const sub =
    Math.abs(gap) < 0.005
      ? 'The two gardens are level.'
      : `Your twin’s garden is ${signedMoney(Math.abs(gap)).replace(/^\+/, '')} ${gap > 0 ? 'larger' : 'smaller'} in this model.`
  const impactText = (impact: { savings: number; pension: number }, e: LifeEvent) => (
    <>
      At {ageLabel(retirementAge)}, adding this event changes modelled savings by{' '}
      <b>{signedMoney(-impact.savings)}</b>
      {impact.pension !== 0 && (
        <>
          {' '}
          and workplace pension by <b>{signedMoney(-impact.pension)}</b>
        </>
      )}
      .{e.kind === 'child' ? " His don't change." : ''}
    </>
  )

  const ages = Array.from(
    { length: Math.floor(retirementAge) - answers.age },
    (_, k) => answers.age + k,
  )
  const place = (a: number) => {
    if (!picking) return
    const e: LifeEvent =
      picking === 'child'
        ? { kind: 'child', age: a }
        : picking === 'partTime'
          ? {
              kind: 'partTime',
              fromAge: a,
              toAge: Math.min(a + length, Math.floor(retirementAge)),
              hoursShare: days / 5,
            }
          : { kind: 'careerBreak', fromAge: a, years: length }
    setEvents([...events, e])
    setPicking(null)
  }
  const markers = new Set(events.map((e) => (e.kind === 'child' ? e.age : e.fromAge)))
  const thinkingOfBaby = picking === 'child' || events.some((e) => e.kind === 'child')

  const hudTop = (
    <div className="hud-top">
      <div className="bar">
        <span className="logo">Plant it</span>
        <button className="edit-pill" onClick={onEdit}>
          <span aria-hidden>✎</span> Edit answers
        </button>
      </div>
      <div className="tabs" role="tablist">
        {SCENARIOS.map((s) => (
          <button
            key={s.key}
            role="tab"
            aria-selected={scenario === s.key}
            className={`tab ${scenario === s.key ? 'on' : ''}`}
            onClick={() => pickTab(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>
      {!(phone && phase === 'result') && (
        <p className="explain">{SCENARIOS.find((s) => s.key === scenario)!.explain}</p>
      )}
      {phase === 'growing' && scenario === 'investing' && (
        <div className="banner">Starting with {amount} a month</div>
      )}
      {phase === 'growing' && hint && (
        <div className="read-garden" role="dialog" aria-labelledby="read-garden-title">
          <h2 id="read-garden-title">How to read your garden</h2>
          <p className="read-garden-who">
            <b>You</b> on the left, <b>your twin</b> on the right. Your garden is your savings.
          </p>
          <ul>
            <li>
              <span className="key-dot gold" aria-hidden />{' '}
              <span>Golden seeds: the euros you save each month</span>
            </li>
            <li>
              <PlotIcon plot="indexFund" size={26} />{' '}
              <span>Each plant: a kind of saving, like a savings account or an index fund</span>
            </li>
            <li>
              <span className="key-dot fruit" aria-hidden />{' '}
              <span>Fruit: what your money has grown on top of what you put in</span>
            </li>
            <li>
              <span className="key-dot sky" aria-hidden />{' '}
              <span>Morning is today, sunset is your retirement</span>
            </li>
          </ul>
          <p className="read-garden-later">
            Forgot? Tap {phone ? '🌱' : '“What do the plants mean?”'} any time.
          </p>
          <button className="btn small" onClick={startGrowing}>
            Start growing
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className={`headline ${scenario !== 'investing' ? 'compact' : ''}`}>
          <p className="eyebrow">
            {phone
              ? `At ${ageLabel(retirementAge)} · ${c.name}`
              : `At ${ageLabel(retirementAge)}, modelled retirement in ${c.inName ?? c.name}`}
          </p>
          <h1>{headline}</h1>
          <p>{sub}</p>
          <button
            className="why-toggle"
            onClick={() => document.getElementById('attribution')?.focus()}
          >
            What shaped the difference? ↓
          </button>
          {phone && (her.final.retirement > 0 || twin.final.retirement > 0) && (
            <p className="pension-line">
              + workplace pension <b>{compactMoney(her.final.retirement)}</b> (his{' '}
              {compactMoney(twin.final.retirement)})
            </p>
          )}
          {!phone && (her.final.retirement > 0 || twin.final.retirement > 0) && (
            <p className="pension-line">
              Plus your workplace pension: <b>{compactMoney(her.final.retirement)}</b> (his:{' '}
              {compactMoney(twin.final.retirement)})
            </p>
          )}
          {scenario === 'investing' && (
            <button className="btn small" onClick={onPlan}>
              Explore next steps →
            </button>
          )}
          {scenario !== 'investing' && (
            <button className="btn small" onClick={() => pickTab('investing')}>
              Try a fund example
            </button>
          )}
        </div>
      )}
    </div>
  )

  const tagList = (
    <div className="tags">
      {visibleTags.map((t) => (
        <div key={t.title} className={`tag ${t.choice ? 'choice' : ''}`}>
          <b>{t.title}</b>
          {t.text}
          {t.sources && <SourceNote sources={t.sources} compact />}
        </div>
      ))}
    </div>
  )

  const hudBottom = (
    <div className="hud-dock">
      <GardenKey plots={plots} unit={unit} small={phone} />
      <div className="hud-bottom">
        <button className="play" onClick={replay} aria-label="Replay the time-lapse">
          ↻
        </button>
        <span className="age">{Math.floor(age)}</span>
        <input
          type="range"
          min={0}
          max={last}
          value={i}
          onChange={(e) => {
            const v = Number(e.target.value)
            setPlaying(false)
            setStep(v)
            setPhase(v === last ? 'result' : 'growing')
          }}
          aria-label="Age"
        />
      </div>
    </div>
  )

  return (
    <div className="garden-page">
      {phone ? (
        <>
          {hudTop}
          {tagList}
          <World mode="her" progress={progress} her={herSide} twin={twinSide} tick={i} />
          <World mode="twin" progress={progress} her={herSide} twin={twinSide} tick={i} />
          {hudBottom}
        </>
      ) : (
        <section className="stage">
          <World mode="wide" progress={progress} her={herSide} twin={twinSide} tick={i} />
          {hudTop}
          {tagList}
          {hudBottom}
        </section>
      )}

      <div className="below">
        <section className="panel wide plan-cta">
          <div>
            <h2>Keep exploring</h2>
          </div>
          <button className="btn" onClick={onPlan}>
            Explore next steps →
          </button>
        </section>

        <section className="panel stack" id="life-happens">
          <h2>Life happens</h2>
          <p className="muted">Tap a card, then the age it happens. Your garden replays with it.</p>
          <div className="cards">
            {CARDS.map((card) => (
              <button
                key={card.kind}
                className={`life-card ${picking === card.kind ? 'on' : ''}`}
                onClick={() => setPicking(picking === card.kind ? null : card.kind)}
              >
                <LifeIcon kind={card.kind} />
                <b>{card.title}</b>
                <span>{card.text}</span>
              </button>
            ))}
          </div>
          {picking === 'partTime' && (
            <div className="chips">
              {[3, 4].map((d) => (
                <button
                  key={d}
                  className={`chip ${days === d ? 'on' : ''}`}
                  onClick={() => setDays(d)}
                >
                  {d} days a week
                </button>
              ))}
            </div>
          )}
          {(picking === 'partTime' || picking === 'careerBreak') && (
            <div className="chips">
              {(picking === 'partTime' ? [2, 5, 10] : [1, 2, 3]).map((y) => (
                <button
                  key={y}
                  className={`chip ${length === y ? 'on' : ''}`}
                  onClick={() => setLength(y)}
                >
                  {y} {y === 1 ? 'year' : 'years'}
                </button>
              ))}
            </div>
          )}
          {picking && (
            <div className="ages" aria-label="Pick an age">
              {ages.map((a) => (
                <button
                  key={a}
                  className={`age-chip ${markers.has(a) ? 'has' : ''}`}
                  onClick={() => place(a)}
                >
                  {a}
                </button>
              ))}
            </div>
          )}
          {events.map((e, k) => (
            <div key={k} className="event">
              <div>
                <b>{describe(e)}</b>
                <p>{impactText(eventImpact(active, e), e)}</p>
              </div>
              <button
                className="chip"
                onClick={() => setEvents(events.filter((_, j) => j !== k))}
                aria-label={`Remove ${describe(e)}`}
              >
                ✕
              </button>
            </div>
          ))}
          {thinkingOfBaby && <BabyPlanning country={answers.country} />}
        </section>

        <section className="panel">
          <WhySection inputs={active} r={why} />
        </section>

        <section className="panel stack wide">
          <h2>Where do these numbers come from?</h2>
          <button className="btn light" onClick={() => setShowNumbers(!showNumbers)}>
            {showNumbers ? 'Hide the numbers' : 'Show all the numbers'}
          </button>
          {showNumbers && (
            <Assumptions country={answers.country} italyTfrToFund={answers.italyTfrToFund} />
          )}
        </section>
      </div>
    </div>
  )
}
