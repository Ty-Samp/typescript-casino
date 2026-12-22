import Money from "../classes/Money";
import GameUi from "../components/GameUi";
import RouletteNumber from "../classes/RouletteNumber";
import { useState } from "react";
import RouletteBets from "../classes/RouletteBets";
import {
  rouletteButtonStyle,
  rouletteGridStyle,
  rouletteBetButtonStyle,
  rouletteSpinButtonStyle,
  rouletteWinNumberStyle,
  rouletteResetButtonStyle,
  mainDivStyle,
  rouletteNumberBetTextStyle,
  rouletteBetButtonDivStyle,
} from "../assets/styles/RouletteStyles";

import {
  defaultBets,
  defaultNumbers,
  getTotalBet,
} from "../components/RouletteHelpers";

function Roulette({
  money,
  updateBalance,
  bet,
  updateBet,
  updateWinAmount,
  numbers,
  updateNumbers,
  bets,
  updateBets,
}: {
  money: Money;
  updateBalance: () => void;
  bet: number;
  updateBet: (num: number) => void;
  updateWinAmount: (num: number) => void;
  numbers: RouletteNumber[];
  updateNumbers: (numbers: RouletteNumber[]) => void;
  bets: RouletteBets[];
  updateBets: (bets: RouletteBets[]) => void;
}) {
  const [winState, setWinState] = useState(0);
  const [displayWinningNumber, setDisplayWinningNumber] = useState(0);

  function handleClick(num: number) {
    const item = numbers[num - 1];
    if (toggle(item, item.bet)) updateNumbers([...numbers]);
  }

  function handleBetType(type: number) {
    const item = bets[type - 1];
    if (toggle(item, item.getBet())) updateBets([...bets]);
  }

  function toggle(item: RouletteNumber | RouletteBets, amount: number) {
    if (item.isSelected()) {
      money.gain(amount);
      item.click();
    } else {
      if (bet <= 0 || bet > money.getBalance()) return false;
      money.lose(bet);
      item.click(bet);
    }
    updateBalance();
    return true;
  }

  function handleSpin() {
    const stake = getTotalBet(numbers, bets);
    if (!stake) return;
    setWinState(1);
    let localWinAmount = 0;
    const winningNumber = Math.floor(Math.random() * 36) + 1;
    setDisplayWinningNumber(winningNumber);
    if (numbers[winningNumber - 1].isSelected()) {
      money.gain(numbers[winningNumber - 1].bet * 36);
      localWinAmount += numbers[winningNumber - 1].bet * 36;
    }
    bets.forEach((bet) => {
      if (bet.isSelected()) {
        if (bet.getType() == 1 && winningNumber % 2 == 0) {
          //checks if even hit
          money.gain(bet.getBet() * 2);
          localWinAmount += bet.getBet() * 2;
        }
        if (bet.getType() == 2 && numbers[winningNumber - 1].isRed()) {
          //checks if reds hit
          money.gain(bet.getBet() * 2);
          localWinAmount += bet.getBet() * 2;
        }
        if (bet.getType() == 3 && !numbers[winningNumber - 1].isRed()) {
          //checks if black hit
          localWinAmount += bet.getBet() * 2;
          money.gain(bet.getBet() * 2);
        }
        if (bet.getType() == 4 && winningNumber % 2 != 0) {
          //checks if odds hit
          localWinAmount += bet.getBet() * 2;
          money.gain(bet.getBet() * 2);
        }
      }
    });
    updateWinAmount(localWinAmount - stake);
    // Keep the same chips up only if the next spin is fully funded.
    if (money.getBalance() >= stake) money.lose(stake);
    else {
      updateNumbers(defaultNumbers());
      updateBets(defaultBets());
    }
    updateBalance();
  }

  function resetBoard() {
    money.gain(getTotalBet(numbers, bets));
    updateBalance();
    updateNumbers(defaultNumbers());
    updateBets(defaultBets());
  }

  return (
    <>
      <div style={mainDivStyle}>
        <div style={rouletteGridStyle}>
          {numbers.map((numObj) => (
            <button
              key={numObj.number}
              type="button"
              style={rouletteButtonStyle(numObj.isRed())}
              onClick={() => handleClick(numObj.number)}
            >
              <span>{numObj.number}</span>
              <span style={rouletteNumberBetTextStyle(numObj.bet != 0)}>
                ${numObj.bet}
              </span>
            </button>
          ))}
        </div>
        <div style={rouletteBetButtonDivStyle}>
          <button
            type="button"
            style={rouletteBetButtonStyle}
            onClick={() => handleBetType(1)}
          >
            Even
            {bets[0].getBet() != 0 && <span>${bets[0].getBet()}</span>}
          </button>
          <button
            type="button"
            style={rouletteBetButtonStyle}
            onClick={() => handleBetType(2)}
          >
            Red
            {bets[1].getBet() != 0 && <span>${bets[1].getBet()}</span>}
          </button>
          <button
            type="button"
            style={rouletteBetButtonStyle}
            onClick={() => handleBetType(3)}
          >
            Black
            {bets[2].getBet() != 0 && <span>${bets[2].getBet()}</span>}
          </button>
          <button
            type="button"
            style={rouletteBetButtonStyle}
            onClick={() => handleBetType(4)}
          >
            Odd
            {bets[3].getBet() != 0 && <span>${bets[3].getBet()}</span>}
          </button>
        </div>
        <div>
          <button
            type="button"
            className=" btn btn-primary btn-lg"
            style={rouletteSpinButtonStyle}
            disabled={!getTotalBet(numbers, bets)}
            onClick={handleSpin}
          >
            <span>Spin!</span>
          </button>
          <button
            type="button"
            style={rouletteResetButtonStyle}
            onClick={() => resetBoard()}
          >
            Reset Board
          </button>
          {winState != 0 && (
            <button
              type="button"
              className={
                numbers[displayWinningNumber - 1].isRed()
                  ? " btn btn-danger"
                  : " btn btn-dark"
              }
              style={rouletteWinNumberStyle}
            >
              {winState != 0 && displayWinningNumber}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Roulette;
