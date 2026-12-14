<div align="center">

# 🌱 Plant It

**How can two gardens grow differently when both start with the same savings rate?**

Plant It is a public-interest, open-source educational prototype exploring structural gender wealth inequality.
Each euro saved is a seed. Compare a garden with a hypothetical male twin’s garden
as pay, care responsibilities and investment patterns change.

[![Try it live](https://img.shields.io/badge/Try_it_live-2E4A1F?style=for-the-badge&logo=githubpages&logoColor=white)](https://paulazabala95.github.io/Plant-it/)
[![CI](https://img.shields.io/github/actions/workflow/status/paulazabala95/Plant-it/ci.yml?branch=main&style=for-the-badge&label=CI&color=E0508A)](https://github.com/paulazabala95/Plant-it/actions)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

<img src="docs/screenshots/welcome-desktop.png" alt="Plant It welcome screen: a woman and her hypothetical twin brother, each with a watering can" width="760">

_Earlier prototype pictured. The wording has since changed._

</div>

---

## 🌷 Try the garden

[Open the published demo](https://paulazabala95.github.io/Plant-it/). This link points to the last successful deployment. Review branches run checks only. The published version may differ from this code.

Try fictional figures. Compare a savings account, your selected mix and a hypothetical fund mix. Add a career break and see what changes in both gardens. Open **What shaped the difference?** to see how individual effects can offset one another even if the gardens finish level.

The working prototype includes six country examples (Netherlands, Spain, Germany, France, Italy and Ireland), a goal explorer, learning reminders and a library of explanations. The engine also supports EU fallback assumptions. Pip is a garden character. The current app has no conversational AI.

## 🔎 How the model works

1. **Income and care.** Both profiles start with the same age and savings rate. The model varies starting pay, expected promotion growth, leave and other work patterns. An initial monthly amount becomes a share of estimated take-home pay, so later contributions change with earnings. Zero pay adds no new seeds. The simulator starts without existing wealth.
2. **Growth.** The [engine](src/engine/simulate.ts) compounds existing balances monthly at `(1 + annual real return)^(1/12) − 1` and adds contributions at month end. Values use today’s euros. Funded workplace pensions are shown separately. State pensions are excluded.
3. **Comparison.** The [scenarios](src/engine/scenarios.ts) include a fixed example with 10% in savings and 90% in modelled funds. This is a comparison setting. Plant It does not assess suitability, recommend allocations or predict personal outcomes.
4. **Attribution.** The [exact Shapley calculation](src/engine/breakdown.ts) evaluates 128 combinations of seven factors. Each contribution is the average marginal change across all 5,040 possible orders. The signed amounts sum to the twin’s final personal savings minus the selected garden’s savings, before display rounding. Positive values increase that difference and negative values offset it.

Structural conditions cover starting pay, promotions, child-related earnings and leave, part-time work and career breaks. Investment and trading patterns cover the investment mix and the twin’s assumed trading costs. Access, income and care responsibilities can influence both groups. The calculation explains how this model behaves. It cannot establish empirical causality or assign individual blame.

## 🌦️ Evidence and limitations

[SOURCES.md](SOURCES.md) records empirical references and [the data modules](src/data/) hold country estimates, transferred research and design assumptions. [DECISIONS.md](DECISIONS.md) preserves the design history.

- The twin combines population estimates from different studies. The binary comparison cannot represent every identity, household or experience. Pay-gap methods differ across countries. These examples cannot rank countries fairly.
- Promotion probabilities become expected annual pay growth. Tax interpolation, leave schedules, child-related earnings changes and funded pension rules simplify individual circumstances. Some effects may overlap.
- Returns are constant. Markets can fall and future inflation, taxes, fees and personal circumstances can change. Zero real growth for crypto is a placeholder. Applying historical US equity trading costs to crypto is an unvalidated extrapolation.
- Results are reproducible for identical inputs, start year and model version. The interface uses the current calendar year. Independent economic review and accessibility evaluation remain outstanding.

## 🔐 Privacy

The React app calculates in the browser without a simulator account or a financial-data backend. It automatically stores answers (including salary and savings), life events, goals, learning progress and reminder settings in local storage when relevant. They can persist across visits on a shared device. Use fictional examples and clear site data in your browser to remove saved information. This can also clear other data on the same origin.

Google Fonts receives external font requests. The [optional signup page](https://paulazabala95.github.io/Plant-it/join/) loads Tally for email collection. Signing up is separate from running the simulation. Calendar exports and copies of a checklist remain wherever you save or share them.

## 🌱 Proposed fellowship work

- Invite economists and people with varied experiences of care and employment to examine the assumptions and test alternative scenarios.
- Evaluate comprehension, keyboard access, motion preferences and screen-reader support with participants.
- Research **Ask Pip**, a proposed educational AI guide. The deterministic engine would calculate values. Pip would explain verified results and their limitations, with tests for numerical accuracy, citations, stereotyping, privacy and inappropriate financial advice. This feature has not been implemented.

## 🧪 Run and check locally

Use Node.js 22 (as in CI) and npm. The Vite base path is `/Plant-it/`.

```bash
npm ci
npm run dev
```

In a separate terminal, run the checks.

```bash
npm test
npm run lint
npm run format:check
npm run build
```

The build type-checks TypeScript and creates both the simulator and signup page in `dist/`. The [UI](src/ui/) connects the calculation engine to the [garden theme](src/themes/).

## Open technology and reuse

We welcome educators, researchers and community groups who want to inspect the calculations, translate the experience, challenge an assumption or adapt the garden. To suggest a model change, share a reproducible example using fictional inputs and a source where available. Independent economic validation and regulatory compliance have not been established.

- **[MPL 2.0](LICENSE)** covers the complete application software, including the simulation, Shapley calculation, garden interface, visualisation, animation and interaction code.
- **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** covers original educational writing and rights Paula Zabala can grant in the garden illustrations and Pip. The project uses AI assistance. No exclusive copyright is claimed in purely generated material.
- **Brand rights** remain separate for the Plant It name, official logo and identifiers. The garden metaphor and educational experience are open to adaptation.
- **Third-party materials** retain their own terms. See the [asset register and credit example](docs/LICENSING.md), [dependency review](docs/DEPENDENCIES.md) and [distribution notices](public/NOTICE.txt).

Made with 🌱 by [Paula Zabala](https://github.com/paulazabala95).
