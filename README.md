# Locked Out

**An escape room where the website is the puzzle and your keyboard is the only key.**

The mouse cursor has been arrested. To free it, finish one simple job on a
website before the clock runs out. It sounds easy, until the website starts
getting in your way.

**[Play it now](https://raimonika20.github.io/locked-out/)** on a computer with a
keyboard. Phones have no Tab key, so the puzzle does not work there.

![The game during a round. A yellow box says "Open the returns policy". Below it, a sock shop is partly covered by a cookie banner. On the right, a sad mouse cursor sits behind bars above a countdown clock.](docs/images/free-the-cursor.png)

## The idea

Many people use the web without a mouse. Some have a motor disability or an
injury. Others are blind and use a screen reader, or simply prefer the keyboard.

A lot of websites only work well with a mouse. A menu opens only on hover, or a
pop-up has a Close button that the keyboard can't reach. Most people never notice
these barriers, because they never run into them.

You can read about these problems in a guide. Locked Out lets you **feel** them
instead: you get stuck, you work it out, and then the game explains what went
wrong and how a real website should fix it.

## Level 1: Free the Cursor

Open the returns policy of a small sock shop within 60 seconds.

| Key | What it does |
|---|---|
| `Tab` | Move to the next button |
| `Shift` + `Tab` | Move back |
| `Enter` | Open or press it |

Stuck? A hint appears after 20 seconds.

<details>
<summary>Spoiler: what is the barrier?</summary>

A cookie banner covers the returns policy. Its Close button is a `<div>`, so a
mouse can click it but `Tab` skips it. The player has to find the hidden button
without seeing where they are.

A real website should use a `<button>`, and keep banners from covering the
element that has keyboard focus. The accessibility guidelines (WCAG) cover both:

- [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- [2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

</details>

The barrier is there on purpose. The rest of the game should work for everyone:
focus moves to each new screen, and animations stop for people who prefer less
motion.

## Run it yourself

You need [Node.js](https://nodejs.org) 24 or 26, and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/raimonika20/locked-out.git
cd locked-out
pnpm install
pnpm dev
```

Then open http://localhost:3000 and put your mouse away.

## How it is built

Next.js, React, TypeScript and Tailwind CSS. Vitest tests the game's rules and
screens, and Playwright plays a full round in a real browser using only the
keyboard. GitHub Actions runs every check on each pull request, then publishes
the game to GitHub Pages after each merge.

| Where | What is there |
|---|---|
| `src/game/game-state.ts` | The rules: one function that decides what happens next |
| `src/game/game.tsx` | The screens and the timer |
| `src/game/sock-shop.tsx` | The shop and its barrier |
| `e2e` | The browser tests |
| `docs/tasks` | Learning tasks |

| Command | What it does |
|---|---|
| `pnpm dev` | Start the app at http://localhost:3000 |
| `pnpm test` | Run the unit tests once |
| `pnpm test:watch` | Rerun unit tests as you save |
| `pnpm test:e2e` | Build the app and test it in Google Chrome |
| `pnpm typecheck` | Check the types |
| `pnpm lint` | Check the code style |

## Ideas for later

- Play the same shop again with the barrier fixed
- More barriers, such as a menu that only opens with a mouse
- Turn a real website into a level
