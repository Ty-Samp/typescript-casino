# React Casino Simulator

I built a browser-based casino simulator to practice managing state across four games in React and TypeScript. Blackjack, Roulette, 3 Card Poker, and Craps share a virtual $1,000 starting balance. Play a round in one game, then switch tables to see how the result carries over.

[Explore the original project](original/README.md) · [See the AI-assisted redesign](ai-assisted/README.md)

## Compare the two versions

I kept the original project alongside an AI-assisted redesign so you can compare how the same games look and work. Roulette is the easiest place to start. Place a bet and spin in each version, then compare how each screen shows the result.

| | [Original](original/) | [AI-assisted](ai-assisted/) |
| --- | --- | --- |
| Roulette result | Displays the winning number on the game screen | Marks the winning pocket on an SVG wheel and shows the number and color in the center |
| Styling | TypeScript style objects organized by screen | A shared CSS file with media queries for different screen sizes |
| Game logic | TypeScript classes and game-specific helpers | Reuses the original classes and helper files unchanged |

## Run locally

Install Node.js with npm. From the repository root, choose one version.

**Original**

```sh
cd original
npm install
npm run dev
```

**AI-assisted**

```sh
cd ai-assisted
npm install
npm run dev
```

Open the local URL that Vite prints in the terminal. To compare both versions side by side, run the second set of commands in a separate terminal from the repository root.

## Simulation rules

All wagers use virtual money. Both roulette tables use numbers 1 through 36 without a zero pocket, so the odds differ from standard casino roulette.
