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
import {
  containerStyle,
  leftPanelStyle,
  diceContainerStyle,
  diceStyle,
  mainButtonStyle,
  actionButtonStyle,
  placeBetButtonStyle,
  placeBetSpanStyle,
  comeBetSpanStyle,
  dontComeBetSpanStyle,
  clearBoardButtonStyle,
  popupMessageStyle,
  middlePanelStyle,
  leftInnerPanelStyle,
  rightPanelDivStyle,
  placeBetDivStyle,
} from "../assets/styles/CrapsStyles";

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
    getDefaultCrapsBets()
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
      <div style={containerStyle}>
        <div style={leftPanelStyle}>
          <div style={leftInnerPanelStyle}>
            {winState !== 1 ? (
              <button
                type="button"
                className="btn"
                style={mainButtonStyle}
                onClick={handlePlay}
              >
                <h1>Play</h1>
              </button>
            ) : (
              <button
                type="button"
                className="btn"
                style={mainButtonStyle}
                onClick={handlePlay}
              >
                <h1>Roll</h1>
              </button>
            )}

            {winState === 1 && (
              <h1 style={popupMessageStyle}>Point = {point}</h1>
            )}
            {winState === 2 && <h1 style={popupMessageStyle}>Round Over</h1>}

            <div style={diceContainerStyle}>
              <div style={diceStyle}>{die1 !== 0 ? die1 : "?"}</div>
              <div style={diceStyle}>{die2 !== 0 ? die2 : "?"}</div>
            </div>

            <h1 style={popupMessageStyle}>
              Total = {die1 !== 0 ? die1 + die2 : "?"}
            </h1>
          </div>
        </div>
        <div style={middlePanelStyle}>
          {winState === 1 && (
            <button
              type="button"
              className="btn"
              style={actionButtonStyle("70px", "white")}
              onClick={() => handleBetClick(7)}
            >
              Dont Come
              {crapsBets[7].isSelected() && (
                <span>${crapsBets[7].getBet()}</span>
              )}
            </button>
          )}

          {winState === 1 && (
            <button
              type="button"
              className="btn"
              style={actionButtonStyle("150px", "red")}
              onClick={() => handleBetClick(3)}
            >
              Come
              {crapsBets[3].isSelected() && (
                <span>${crapsBets[3].getBet()}</span>
              )}
            </button>
          )}

          <button
            type="button"
            className="btn"
            style={actionButtonStyle("350px", "yellow")}
            onClick={() => handleBetClick(2)}
          >
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2 - 3 - 4 -
            Field - 9 - 10 -11 -12
            {crapsBets[2].isSelected() && <span>${crapsBets[2].getBet()}</span>}
          </button>

          {winState !== 1 && (
            <>
              <button
                type="button"
                className="btn"
                style={actionButtonStyle("100px", "white")}
                onClick={() => handleBetClick(1)}
              >
                Don't Pass Bar
                {crapsBets[1].isSelected() && (
                  <span>${crapsBets[1].getBet()}</span>
                )}
              </button>

              <button
                type="button"
                className="btn"
                style={actionButtonStyle("130px", "white")}
                onClick={() => handleBetClick(0)}
              >
                Pass Line
                {crapsBets[0].isSelected() && (
                  <span>${crapsBets[0].getBet()}</span>
                )}
              </button>
            </>
          )}
        </div>

        <div style={rightPanelDivStyle}>
          {[
            [4, 5],
            [6, 8],
            [9, 10],
          ].map((row) => (
            <div key={row.join("-")} style={placeBetDivStyle}>
              {row.map((num) => (
                <button
                  key={num}
                  type="button"
                  className="btn"
                  style={placeBetButtonStyle}
                  onClick={() => handleBetClick(num)}
                >
                  <span>{num}</span>
                  <span style={placeBetSpanStyle(crapsBets[num].isSelected())}>
                    Place Bet: {crapsBets[num].getBet()}
                  </span>
                  <span
                    style={comeBetSpanStyle(crapsBets[num].getComeBet() > 0)}
                  >
                    Come Bet: {crapsBets[num].getComeBet()}
                  </span>
                  <span
                    style={dontComeBetSpanStyle(
                      crapsBets[num].getDontComeBet() > 0
                    )}
                  >
                    Don't Come Bar: {crapsBets[num].getDontComeBet()}
                  </span>
                </button>
              ))}
            </div>
          ))}
          <button
            type="button"
            className="btn"
            style={clearBoardButtonStyle}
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
