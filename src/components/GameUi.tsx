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
  AppSwitch,
  money,
  balance,
  updateBet,
  bet,
  winAmount,
  updateWinAmount,
}: {
  app: number;
  AppSwitch: (num: number) => void;
  money: Money;
  balance: number;
  updateBet: (num: number) => void;
  bet: number;
  winAmount: number | null;
  updateWinAmount: (num: number | null) => void;
}) {
  const [localBet, setLocalBet] = useState(bet);
  const [showChange, setShowChange] = useState(false);

  function betUp(num: number) {
    setLocalBet((prev) => Math.min(prev + num, money.getBalance()));
  }

  function betDown(num: number) {
    setLocalBet((prev) => Math.max(prev - num, 0));
  }

  // Sync with parent whenever localBet changes
  useEffect(() => {
    updateBet(localBet);
  }, [localBet]);

  useEffect(() => {
    if (winAmount !== null && winAmount !== 0 && localBet !== 0) {
      setShowChange(true);

      const timer = setTimeout(() => {
        setShowChange(false);
        updateWinAmount(null);
      }, 1500); // fade after 1.5 seconds

      return () => clearTimeout(timer);
    }
  }, [winAmount, localBet]);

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
              value={bet}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                // Prevent NaN, enforce bounds
                if (!isNaN(val)) {
                  setLocalBet(Math.max(0, Math.min(val, money.getBalance())));
                }
              }}
              style={betNumberBoxStyle}
            />
          </div>

          <div style={betButtonsDivStyle}>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => betUp(500)}
            >
              ^
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => betUp(50)}
            >
              ^
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => betDown(50)}
            >
              v
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              style={betButtonsStyle}
              onClick={() => betDown(500)}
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
