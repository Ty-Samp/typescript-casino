# React Casino Simulator

An interactive, browser-based casino simulator developed using React and TypeScript. The application features four playable casino games with a shared virtual balance, interactive betting systems, and game-specific payout calculations.

## Project Overview

I originally developed this project to strengthen my understanding of React and TypeScript through an application that required more complex programming logic. I chose casino games because they provided an opportunity to work with probability, object-oriented programming, state management, and interactive user interfaces.

After completing the original project, I decided to explore how AI-assisted development could improve an existing application. Both versions are included in this repository to demonstrate my independent programming abilities and my experience using AI as a development tool.

- [Original Project](original/README.md)
- [AI-Assisted Project](ai-assisted/README.md)

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React | Component-based user interfaces and state management |
| TypeScript | Game logic, object-oriented programming, and type safety |
| HTML | Application structure |
| CSS | Styling, layouts, and responsive design |
| Vite | Development environment and production builds |
| npm | Package and dependency management |
| Git & GitHub | Version control and project documentation |

## Features

- Four playable casino games
- Shared virtual starting balance of $1,000
- Adjustable wager amounts
- Game-specific betting systems
- Automatic payout calculations
- Dynamic balance and result updates
- Navigation between games while maintaining the player's balance

## Available Games

### Blackjack

- Player and dealer card management
- Dynamic hand value calculations
- Hit and stand functionality
- Win, loss, and tie detection

### Roulette

- Interactive betting grid
- Individual number and group betting options
- Multiple simultaneous wagers
- Random winning number generation
- Individual and combined payout calculations

### 3 Card Poker

- Randomized card dealing
- Player and dealer hand evaluation
- Hand ranking and comparison
- Betting, folding, and optional pair wagers

### Craps

- Simulated dice rolls
- Multiple betting options
- Place, Come, and Don't Come wagers
- Betting outcomes determined by dice combinations and game state

## Technical Challenges

Several aspects of this project required managing multiple pieces of information and ensuring that they remained consistent throughout gameplay.

### State Management

One of the main challenges was maintaining a shared balance across four games while allowing each game to manage its own individual state. I used React state and component properties to communicate changes between the main application and individual game components.

### Betting and Payout Logic

Games such as Roulette and Craps allow multiple wagers to be active simultaneously. This required tracking individual bets, evaluating winning conditions, and calculating the appropriate payouts for each wager.

For example, a player betting on both an individual roulette number and its corresponding color can win both wagers during the same round.

### Object-Oriented Programming

I used TypeScript classes to organize information related to money, cards, roulette numbers, and betting options. This helped separate game data from the user interface and made it easier to manage individual objects throughout the application.

### Code Organization

As the application expanded, I separated individual games, reusable components, helper functions, classes, and styling into their own files to improve readability and maintainability.

## Original vs. AI-Assisted Development

The original version represents my independent development of the application. The AI-assisted version builds upon that foundation using ChatGPT to explore improvements to the user interface, styling, and overall user experience.

I preserved both versions to demonstrate the progression of the project and provide a direct comparison between the two development approaches.

| Feature | Original | AI-Assisted |
| --- | --- | --- |
| Four playable games | Yes | Yes |
| Shared balance system | Yes | Yes |
| Betting and payout logic | Yes | Yes |
| Object-oriented game models | Yes | Yes |
| Styling | TypeScript style objects | Centralized CSS stylesheet |
| Visual roulette wheel | No | Yes |
| Roulette result display | Numerical display | SVG wheel with highlighted winning pocket |
| Responsive styling | Limited | Expanded with CSS media queries |
| User interface | Original design | Redesigned interface |

More information about each development process is available in the individual project READMEs.

- [View Original Version](original/)
- [View AI-Assisted Version](ai-assisted/)

## Project Structure

```text
React-Casino-Simulator/
├── original/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── classes/
│   │   ├── components/
│   │   └── pages/
│   ├── package.json
│   └── README.md
│
├── ai-assisted/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── classes/
│   │   ├── components/
│   │   └── pages/
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm

Clone or download this repository and open a terminal in the project's root directory.

### Original Version

```bash
cd original
npm install
npm run dev
```

### AI-Assisted Version

```bash
cd ai-assisted
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

Both versions can be run simultaneously using separate terminals to compare their functionality and appearance.

## Skills Demonstrated

- React component development
- TypeScript programming
- Object-oriented programming
- State management
- Algorithm design
- Conditional logic
- Array and object manipulation
- Event handling
- User interface development
- Code organization and modularity
- AI-assisted software development

## Future Improvements

- Persistent player balances using local storage
- Player statistics and betting history
- Automated testing for game logic and payout calculations
- Additional casino games
- Further mobile optimization
- Improved accessibility

## Disclaimer

This project was developed for educational and entertainment purposes. All wagers use virtual currency, and no real-money gambling is involved.

Certain game rules have been simplified for development purposes. For example, Roulette uses numbers 1 through 36 without a zero pocket, resulting in different probabilities from traditional casino roulette.

## Author

Ty Samp  
University of Wisconsin Oshkosh
