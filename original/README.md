# React Casino Simulator · Original

[Project overview](../README.md) · [AI-assisted redesign](../ai-assisted/README.md)

The main challenge in this version was keeping a single balance accurate while each game tracked different information. Blackjack needs a running hand total, while Roulette needs to track several bets that can all win on the same spin.

## How the games work

| Game | What the code tracks |
| --- | --- |
| [Blackjack](src/pages/BlackJack.tsx) | Player and dealer cards, hand totals, and round results |
| [Roulette](src/pages/Roulette.tsx) | Selected numbers, outside bets such as red or even, and the winning number |
| [3 Card Poker](src/pages/Poker.tsx) | Player and dealer hands, the decision to bet or fold, and an optional pair wager |
| [Craps](src/pages/Craps.tsx) | Dice totals and wagers such as Place, Come, and Don't Come |

## Follow a roulette bet through the code

1. [App.tsx](src/App.tsx) holds the current wager and displayed balance in React state. It passes these values and update functions to the game screen and [shared controls](src/components/GameUi.tsx).
2. In [Roulette.tsx](src/pages/Roulette.tsx), selecting a number deducts the stake from the [Money](src/classes/Money.ts) object. Deselecting it before the spin returns the stake.
3. The `handleSpin` function picks a number from 1 through 36. It checks the individual number first, then evaluates each selected outside bet.

For example, start with $1,000 and place $10 on 8 and $10 on even. The available balance drops to $980. If 8 wins, the number returns $360 and even returns $20, bringing the balance to **$1,360**. Both returns include the original stakes.

## Run locally

From the `original` folder with Node.js and npm installed, run the following commands.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to type-check the project and create a production build.
