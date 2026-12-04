import Money from "../classes/Money";
import {
  divOne,
  gameButtonsDiv,
  titleStyle,
  gameButtons,
  balanceStyle,
} from "../assets/styles/MainMenuStyles";

function MainMenu({
  AppSwitch,
  money,
}: {
  AppSwitch: (num: number) => void;
  money: Money;
}) {
  return (
    <>
      <div style={divOne}>
        <h1 style={balanceStyle}>{`💵 Balance: $${money.getBalance()}`}</h1>
        <div style={gameButtonsDiv}>
          <h1 style={titleStyle}>React Practice Casino</h1>
          <h2>Select A Game</h2>

          <button
            type="button"
            style={gameButtons} // optional fixed width
            onClick={() => AppSwitch(1)}
          >
            Black Jack ♠️
          </button>

          <button
            type="button"
            style={gameButtons}
            onClick={() => AppSwitch(2)}
          >
            Roulette 🔴⚫
          </button>

          <button
            type="button"
            style={gameButtons}
            onClick={() => AppSwitch(3)}
          >
            3 Card Poker 🂡 🂡 🂡
          </button>
          <button
            type="button"
            style={gameButtons}
            onClick={() => AppSwitch(4)}
          >
            Craps 🎲
          </button>
        </div>
      </div>
    </>
  );
}

export default MainMenu;
