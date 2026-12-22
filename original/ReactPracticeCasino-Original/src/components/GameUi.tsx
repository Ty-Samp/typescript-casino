import { useState, useEffect } from "react";
import Money from "../classes/Money";
import {
  betButtonsStyle,
  divOne,
  betButtonsDivStyle,
  winAmountStyle,
  balanceStyle,
  topLeftDivStyle,
  betNumberBoxStyle,
  topRightDivStyle,
  gameTextStyle,
  betAmountLabelStyle,
  betBorderBoxStyle,
  mainMenuButtonStyle,
} from "../assets/styles/GameUiStyles";

function GameUi({
  app,
  resultId,
  AppSwitch,
  money,
  balance,
  updateBet,
  bet,
  winAmount,
  updateWinAmount,
}: {
  app: number;
  resultId: number;
  AppSwitch: (num: number) => void;
  money: Money;
  balance: number;
  updateBet: (num: number) => void;
  bet: number;
  winAmount: number | null;
  updateWinAmount: (num: number | null) => void;
}) {
  const [showChange, setShowChange] = useState(false);

  function changeBet(value: number) {
    updateBet(Math.max(0, Math.min(Math.floor(value), balance)));
  }

  useEffect(() => {
    if (winAmount !== null && winAmount !== 0) {
      setShowChange(true);

      const timer = setTimeout(() => {
        setShowChange(false);
        updateWinAmount(null);
      }, 1500); // fade after 1.5 seconds

      return () => clearTimeout(timer);
    }
    else setShowChange(false);
  }, [winAmount, resultId]);

  return (
    <>
      <div style={divOne}>
        <div style={topLeftDivStyle}>
          <button
            type="button"
            style={mainMenuButtonStyle}
            className="btn  btn-lg"
            onClick={() => AppSwitch(0)}
          >
            <h1>Main Menu</h1>
          </button>
          {app == 1 && <h1 style={gameTextStyle}>Black Jack ♠️</h1>}
          {app == 2 && <h1 style={gameTextStyle}>Roulette 🔴⚫</h1>}
          {app == 3 && <h1 style={gameTextStyle}>3 Card Poker 🂡 🂡 🂡</h1>}
          {app == 4 && <h1 style={gameTextStyle}>Craps 🎲</h1>}
        </div>

        <div style={topRightDivStyle}>
          <div style={betBorderBoxStyle}>
            <h1 style={betAmountLabelStyle}>Bet Amount: $</h1>
            <input
              type="number"
              min={0}
              max={balance}
              value={bet || ""}
              placeholder="0"
              onChange={e => changeBet(Number(e.target.value))}
              style={betNumberBoxStyle}
            />
          </div>

          <div style={betButtonsDivStyle}>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => changeBet(bet + 500)}
            >
              ^
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => changeBet(bet + 50)}
            >
              ^
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => changeBet(bet - 50)}
            >
              v
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => changeBet(bet - 500)}
            >
              v
            </button>
          </div>
          <h1 style={balanceStyle}>💵 Balance: ${balance}</h1>
        </div>
      </div>
      {/* Win Amount Display */}
      <div style={winAmountStyle(showChange, winAmount)}>
        {winAmount !== null &&
          (winAmount >= 0 ? `+${winAmount}` : `${winAmount}`)}
      </div>
    </>
  );
}

export default GameUi;
