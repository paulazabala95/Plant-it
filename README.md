<div align="center">

# 🌱 Plant It

**Have you ever pictured your life with, and without, investing?**

Meet your identical twin brother. Same job, same savings, same life. The only difference: he's a man.
Plant It grows both your savings as two gardens, side by side, all the way to retirement.

[![Try it live](https://img.shields.io/badge/Try_it_live-2E4A1F?style=for-the-badge&logo=githubpages&logoColor=white)](https://paulazabala95.github.io/Plant-it/)
[![CI](https://img.shields.io/github/actions/workflow/status/paulazabala95/Plant-it/ci.yml?branch=main&style=for-the-badge&label=CI&color=E0508A)](https://github.com/paulazabala95/Plant-it/actions)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

<img src="docs/screenshots/welcome-desktop.png" alt="Plant It welcome screen: a woman and her identical twin brother, each with a watering can" width="760">

</div>

---

## 💡 The idea

Women don't invest worse, they invest **less**. Plant It makes that gap something you can see:
every euro you save is a seed, and your garden shows what it becomes by retirement, next to your
twin's.

> **Invest more, behave like you.** The fix is never "invest like men".

## 🌼 How it works

|     | Step     | What happens                                                           |
| --- | -------- | ---------------------------------------------------------------------- |
| 1️⃣  | **See**  | Five questions, then your savings grow as a garden next to your twin's |
| 2️⃣  | **Plan** | Try small changes and watch what they do to the gap                    |
| 3️⃣  | **Act**  | Get a step-by-step plan with dates                                     |

<p align="center">
  <img src="docs/screenshots/welcome-phone.png" alt="Welcome screen on a phone" width="260">
  &nbsp;&nbsp;
  <img src="docs/screenshots/garden-phone.png" alt="Garden results on a phone: the gap and why it happens" width="260">
</p>

## ✨ What makes it different

- **Every number has a source.** No invented figures: each default traces back to [`SOURCES.md`](SOURCES.md).
- **Six countries:** 🇳🇱 NL · 🇪🇸 ES · 🇩🇪 DE · 🇫🇷 FR · 🇮🇹 IT · 🇮🇪 IE, with an EU fallback.
- **Explains the why:** the gap is split into causes (investing less, same-role pay gap, fewer
  promotions) with a fair, order-independent breakdown.
- **Private:** free, no sign-up, your answers stay on your device.
- **Mobile-first**, built to look good at phone width.

## 🧪 Run it locally

```bash
npm install
npm run dev
```

| Command             | What it does        |
| ------------------- | ------------------- |
| `npm test`          | Unit tests (Vitest) |
| `npm run lint`      | ESLint              |
| `npm run typecheck` | TypeScript          |
| `npm run build`     | Production build    |

## 🗂️ How it's built

| Layer      | Folder        | Job                                                   |
| ---------- | ------------- | ----------------------------------------------------- |
| **Engine** | `src/engine/` | Pure, tested functions: inputs in, timeline out       |
| **Theme**  | `src/themes/` | Turns the numbers into plants, growth stages, seasons |
| **UI**     | `src/ui/`     | React screens; never does money maths itself          |
| **Data**   | `src/data/`   | Sourced country defaults                              |

Product and modelling decisions are logged in [`DECISIONS.md`](DECISIONS.md).

---

<p align="center"><sub>Not financial advice. These are illustrative assumptions.<br>Made with 🌱 by <a href="https://github.com/paulazabala95">Paula Zabala</a></sub></p>
