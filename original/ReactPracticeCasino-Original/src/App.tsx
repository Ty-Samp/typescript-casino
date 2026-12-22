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

function App() {
  const [money] = useState(() => new Money(1000));
  const [app, setApp] = useState(0);
  const [balance, setBalance] = useState(money.getBalance());
  const [bet, setBet] = useState(50);
  const [winAmount, setWinAmount] = useState<number | null>(null);
  const [numbers, setNumbers] = useState<RouletteNumber[]>(defaultNumbers);
  const [bets, setBets] = useState<RouletteBets[]>(defaultBets);

  const [resultId, setResultId] = useState(0);

  function AppSwitch(number: number) {
    setWinAmount(null);
    setApp(number);
  }

  function updateBalance() {
    const available = money.getBalance();
    setBalance(available);
    setBet(previous => Math.min(previous || 50, available));
  }

  function updateWinAmount(amount: number | null) {
    setWinAmount(amount);
    setResultId(id => id + 1);
  }

  const shared = { money, bet, updateBet: setBet, updateBalance, updateWinAmount };
  return (
    <>
      {app === 0 && <MainMenu AppSwitch={AppSwitch} money={money} />}
      <div hidden={app === 0}>
        <div style={gameScreenStyle}>
          <GameUi {...shared} app={app} AppSwitch={AppSwitch} balance={balance}
            winAmount={winAmount} resultId={resultId} />
          {/* Keep unfinished hands and chips on their tables when switching games. */}
          <div style={{ display: app === 1 ? "contents" : "none" }}>
            <BlackJack {...shared} />
          </div>
          <div style={{ display: app === 2 ? "contents" : "none" }}>
            <Roulette {...shared} numbers={numbers} updateNumbers={setNumbers}
              bets={bets} updateBets={setBets} />
          </div>
          <div style={{ display: app === 3 ? "contents" : "none" }}>
            <Poker {...shared} />
          </div>
          <div style={{ display: app === 4 ? "contents" : "none" }}>
            <Craps {...shared} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
