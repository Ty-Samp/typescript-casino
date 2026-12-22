# React Casino Simulator · AI-Assisted Redesign

[Project overview](../README.md) · [Original project](../original/README.md)

I used ChatGPT to help redesign the four game screens and add a static roulette wheel. My goal for Roulette was to make the outcome easy to read at a glance. I wanted the wheel beside the betting grid and the result visible immediately, without waiting for a spin animation.

## How the wheel works

[The roulette page](src/pages/Roulette.tsx) determines the winning number and passes it to [RouletteWheel.tsx](src/components/RouletteWheel.tsx) through the `winner` prop. The wheel uses that same result for three visual cues.

- A white marker identifies the winning pocket.
- The center displays the winning number in large type.
- A text label spells out the color so the player can read it without relying on color alone.

The component draws 36 SVG pockets, each rotated 10 degrees from the previous one. It uses the existing [roulette color helper](src/components/RouletteHelpers.ts) to color the pockets. The wheel has no zero pocket because the original game only generates numbers from 1 through 36.

## What changed in the code

The redesign moved the [original screen styles](../original/src/assets/styles/) into [Casino.css](src/assets/styles/Casino.css). The stylesheet includes media queries that adjust the layout for narrower windows. The React pages and shared [game controls](src/components/GameUi.tsx) also changed.

The [TypeScript classes](src/classes/) and the helper files for all four games are identical to the original version. To see how the result display changed, compare the [original roulette page](../original/src/pages/Roulette.tsx) with the [redesigned page](src/pages/Roulette.tsx).

## Run locally

From the `ai-assisted` folder with Node.js and npm installed, run the following commands.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to type-check the project and create a production build.

## Try the redesign

1. Open Roulette and place a bet. After the spin, compare the marked pocket with the number and color in the center.
2. Resize the browser window to see how the wheel and betting grid fit at different widths.
3. Switch to another game and check that the balance carries over.
