import money from "../classes/Money";
import { useState, useEffect } from "react";
import {
  getDefaultCrapsBets,
  diceRoll,
  betResults,
  getWinState,
  getPoint,
  updateBets,
  refundBoardBets,
  resetBoardUi,
} from "../components/CrapsHelper";
import CrapsBets from "../classes/CrapsBets";

function Craps({
  money,
  updateBalance,
  bet,
  updateBet,
  updateWinAmount,
}: {
  money: money;
  updateBalance: () => void;
  bet: number;
  updateBet: (num: number) => void;
  updateWinAmount: (num: number) => void;
}) {
  const [die1, setDie1] = useState(0);
  const [die2, setDie2] = useState(0);
  const [crapsBets, setCrapsBets] = useState<CrapsBets[]>(
    getDefaultCrapsBets(),
  );
  const [point, setPoint] = useState(0);
  const [winState, setWinState] = useState(0);

  function handleBetClick(type: number) {
    const newBets = [...crapsBets];

    if (newBets[type].isSelected()) {
      //Deselects Bet
      money.gain(newBets[type].getBet());
      newBets[type].isClicked();
    } else {
      //Selects Bet
      money.lose(bet);
      newBets[type].isClicked(bet);
    }
    console.log(newBets[type].getBet());
    updateBalance();
    setCrapsBets(newBets);
  }

  function handleClearBoard() {
    money.gain(refundBoardBets(crapsBets, winState));
    setCrapsBets(resetBoardUi(crapsBets, winState));
    updateBalance();
  }

  function handlePlay() {
    const tempDie1 = diceRoll();
    const tempDie2 = diceRoll();
    const total = tempDie1 + tempDie2;
    const tempBets = [...crapsBets];
    const tempWinState = getWinState(total, winState, point);
    updateWinAmount(betResults(total, winState, tempBets, point, true));
    money.gain(betResults(total, winState, tempBets, point, false));
    setDie1(tempDie1);
    setDie2(tempDie2);
    updateBalance();
    setWinState(getWinState(total, winState, point));
    setPoint(getPoint(total, point, winState));
    setCrapsBets(updateBets(total, tempWinState, winState, tempBets, point));
    console.log("total:", total);
    console.log("winState:", winState);
    console.log("point:", point);
    console.log(tempBets[3].getBet());
  }
  return (
    <>
      <div className="craps">
        <div className="leftPanel">
          <div className="leftInnerPanel">
            {winState !== 1 ? (
              <button
                type="button"
                className="primary"
                onClick={handlePlay}
              >
                <h1>Play</h1>
              </button>
            ) : (
              <button
                type="button"
                className="primary"
                onClick={handlePlay}
              >
                <h1>Roll</h1>
              </button>
            )}

            {winState === 1 && (
              <h1 className="popupMessage">Point = {point}</h1>
            )}
            {winState === 2 && <h1 className="popupMessage">Round Over</h1>}

            <div className="diceContainer">
              <div className="dice">{die1 !== 0 ? die1 : "?"}</div>
              <div className="dice">{die2 !== 0 ? die2 : "?"}</div>
            </div>

            <h1 className="popupMessage">
              Total = {die1 !== 0 ? die1 + die2 : "?"}
            </h1>
          </div>
        </div>
        <div className="middlePanel">
          {winState === 1 && (
            <button
              type="button"
              className="lineBet"
              onClick={() => handleBetClick(7)}
            >
              <span>Don't Come</span>
              <span>
                {crapsBets[7].isSelected() ? `$${crapsBets[7].getBet()}` : ""}
              </span>
            </button>
          )}

          {winState === 1 && (
            <button
              type="button"
              className="lineBet"
              onClick={() => handleBetClick(3)}
            >
              <span>Come</span>
              <span>
                {crapsBets[3].isSelected() ? `$${crapsBets[3].getBet()}` : ""}
              </span>
            </button>
          )}

          <button
            type="button"
            className="lineBet"
            onClick={() => handleBetClick(2)}
          >
            <span>2 - 3 - 4 - Field - 9 - 10 - 11 - 12</span>

            <span>
              {crapsBets[2].isSelected() ? `$${crapsBets[2].getBet()}` : ""}
            </span>
          </button>

          {winState !== 1 && (
            <>
              <button
                type="button"
                className="lineBet"
                onClick={() => handleBetClick(1)}
              >
                <span>Don't Pass Bar</span>
                <span>
                  {crapsBets[1].isSelected() ? `$${crapsBets[1].getBet()}` : ""}
                </span>
              </button>

              <button
                type="button"
                className="lineBet"
                onClick={() => handleBetClick(0)}
              >
                <span>Pass Line</span>
                <span>
                  {crapsBets[0].isSelected() ? `$${crapsBets[0].getBet()}` : ""}
                </span>
              </button>
            </>
          )}
        </div>

        <div className="rightPanelDiv">
          {[
            [4, 5],
            [6, 8],
            [9, 10],
          ].map((row) => (
            <div key={row.join("-")} className="placeBetDiv">
              {row.map((num) => (
                <button
                  key={num}
                  type="button"
                  className="placeBetButton"
                  onClick={() => handleBetClick(num)}
                >
                  <span>{num}</span>
                  <span hidden={!(crapsBets[num].isSelected())}>
                    Place Bet: ${crapsBets[num].getBet()}
                  </span>
                  <span
                    hidden={!(crapsBets[num].getComeBet() > 0)}
                  >
                    Come Bet: ${crapsBets[num].getComeBet()}
                  </span>
                  <span
                    hidden={!(crapsBets[num].getDontComeBet() > 0)}
                  >
                    Don't Come Bar: ${crapsBets[num].getDontComeBet()}
                  </span>
                </button>
              ))}
            </div>
          ))}
          <button
            type="button"
            className="clearBoardButton"
            onClick={() => handleClearBoard()}
          >
            <h1>Clear Board</h1>
          </button>
        </div>
      </div>
    </>
  );
}
export default Craps;
