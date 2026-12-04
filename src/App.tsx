import { useState } from "react";
import BlackJack from "./pages/BlackJack";
import Poker from "./pages/Poker";
import Craps from "./pages/Craps";
import MainMenu from "./pages/MainMenu";
import Money from "./classes/Money";
import Roulette from "./pages/Roulette";
import GameUi from "./components/GameUi";
import RouletteNumber from "./classes/RouletteNumber";
import RouletteBets from "./classes/RouletteBets";
import { defaultBets, defaultNumbers } from "./components/RouletteHelpers";
import { gameScreenStyle } from "./assets/styles/AppStyles";

const money = new Money(1000);

function App() {
  const [app, setApp] = useState(0);
  const [balance, setBalance] = useState(money.getBalance());
  const [bet, setBet] = useState(50);
  const [winAmount, setWinAmount] = useState<number | null>(null);
  const [numbers, setNumbers] = useState<RouletteNumber[]>(defaultNumbers);
  const [bets, setBets] = useState<RouletteBets[]>(defaultBets);

  function AppSwitch(number: number) {
    setApp(number);
  }
  //updates UI
  function updateBalance() {
    setBalance(money.getBalance());
  }

  function updateBet(number: number) {
    setBet(number);
  }

  function updateWinAmount(number: number | null) {
    setWinAmount(number);
  }

  function updateNumbers(numbers: RouletteNumber[]) {
    setNumbers(numbers);
  }

  function updateBets(bets: RouletteBets[]) {
    setBets(bets);
  }

  if (app === 1)
    return (
      <>
        <div style={gameScreenStyle}>
          <GameUi
            app={app}
            AppSwitch={AppSwitch}
            money={money}
            balance={balance}
            updateBet={updateBet}
            bet={bet}
            winAmount={winAmount}
            updateWinAmount={updateWinAmount}
          />
          <BlackJack
            money={money}
            updateBet={updateBet}
            updateBalance={updateBalance}
            bet={bet}
            updateWinAmount={updateWinAmount}
          />
        </div>
      </>
    );

  if (app === 2)
    return (
      <>
        <div style={gameScreenStyle}>
          <GameUi
            app={app}
            AppSwitch={AppSwitch}
            money={money}
            balance={balance}
            updateBet={updateBet}
            bet={bet}
            updateWinAmount={updateWinAmount}
            winAmount={winAmount}
          />
          <Roulette
            money={money}
            updateBalance={updateBalance}
            updateBet={updateBet}
            bet={bet}
            updateWinAmount={updateWinAmount}
            numbers={numbers}
            updateNumbers={updateNumbers}
            bets={bets}
            updateBets={updateBets}
          />
        </div>
      </>
    );

  if (app == 3)
    return (
      <>
        <div style={gameScreenStyle}>
          <GameUi
            app={app}
            AppSwitch={AppSwitch}
            money={money}
            balance={balance}
            updateBet={updateBet}
            bet={bet}
            updateWinAmount={updateWinAmount}
            winAmount={winAmount}
          />
          <Poker
            money={money}
            updateBalance={updateBalance}
            bet={bet}
            updateBet={updateBet}
            updateWinAmount={updateWinAmount}
          />
        </div>
      </>
    );
  if (app == 4)
    return (
      <>
        <div style={gameScreenStyle}>
          <GameUi
            app={app}
            AppSwitch={AppSwitch}
            money={money}
            balance={balance}
            updateBet={updateBet}
            bet={bet}
            updateWinAmount={updateWinAmount}
            winAmount={winAmount}
          />
          <Craps
            money={money}
            updateBalance={updateBalance}
            bet={bet}
            updateBet={updateBet}
            updateWinAmount={updateWinAmount}
          />
        </div>
      </>
    );

  return <MainMenu AppSwitch={AppSwitch} money={money} />;
}

export default App;
