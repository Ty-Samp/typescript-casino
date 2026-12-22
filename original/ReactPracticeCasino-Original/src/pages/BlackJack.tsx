import { useState } from "react";
import { generateCard, cardToValue } from "../components/BlackJackHelpers";
import Money from "../classes/Money";
import {
  actionButtonDivStyle,
  actionButtonStyle,
  playButtonStyle,
  cardDivStyle,
  cardStyle,
  mainDivStyle,
  handLableStyle,
  totalStyle,
  cardTextStyle,
  totalAndCardDivStyle,
  gameStatusDivStyle,
  gameStatusStyle,
  playButtonTextStyle,
  actionButtonTextStyle,
} from "../assets/styles/BlackJackStyles";

function sumCards(cards: string[]) {
  let total = 0;
  let aces = 0;

  for (const c of cards) {
    if (c === "A") {
      aces++;
      total += 11;
    } else {
      total += cardToValue(c);
    }
  }

  // Downgrade Aces from 11 → 1 as needed
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }

  return total;
}

export default function BlackJackfunction({
  money,
  updateBet,
  updateBalance,
  bet,
  updateWinAmount,
}: {
  money: Money;
  updateBet: (num: number) => void;
  updateBalance: () => void;
  bet: number;
  updateWinAmount: (num: number) => void;
}) {
  const [stay, setStay] = useState(false);
  const [dealerCards, setDealerCards] = useState<string[]>(() => []);
  const [playerCards, setPlayerCards] = useState<string[]>(() => []);

  const [winState, setWinState] = useState(0);
  const playerTotal = sumCards(playerCards);
  const dealerVisibleTotal = stay
    ? sumCards(dealerCards)
    : sumCards(dealerCards.slice(0, 1));

  const handleHit = () => {
    const next = [...playerCards, generateCard()];
    setPlayerCards(next);
    const total = sumCards(next);
    if (total > 21) {
      setStay(true);
      setWinState(2);
      updateWinAmount(-money.getBet());
    } else if (total === 21) {
      handleStay(next);
    }
  };

  const handleStay = (PlayerCards: string[]) => {
    setStay(true);

    let dealerHand = [...dealerCards];
    while (sumCards(dealerHand) < 17) {
      dealerHand.push(generateCard());
    }

    // Determine outcome once
    const playerTotal = sumCards(PlayerCards);
    const dealerTotal = sumCards(dealerHand);

    if (dealerTotal > playerTotal && dealerTotal < 22) {
      setWinState(2); // lose
      updateWinAmount(money.getBet() * -1);
    } else if (dealerTotal === playerTotal) {
      setWinState(3); // push
      money.push(); // return bet
      updateWinAmount(0);
    } else {
      setWinState(1); // win
      money.win();
      updateWinAmount(money.getBet());
    }
    updateBalance();
    setDealerCards(dealerHand); // update dealer once
  };

  const handleBet = () => {
    if (winState === 5 || bet <= 0 || bet > money.getBalance()) return;
    const player = [generateCard(), generateCard()];
    const dealer = [generateCard(), generateCard()];
    setDealerCards(dealer);
    setPlayerCards(player);
    money.play(bet);
    const natural = sumCards(player) === 21;
    const dealerNatural = sumCards(dealer) === 21;
    setStay(natural || dealerNatural);
    if (natural && dealerNatural) {
      money.push();
      setWinState(3);
      updateWinAmount(0);
    } else if (natural) {
      money.blackJack();
      setWinState(4);
      updateWinAmount(Math.round(bet * 1.5));
    } else if (dealerNatural) {
      setWinState(2);
      updateWinAmount(-bet);
    } else {
      setWinState(5);
      updateWinAmount(0);
    }
    updateBalance();
  };

  return (
    <>
      <div style={mainDivStyle}>
        <h1 style={handLableStyle}>Dealer </h1>

        <div style={totalAndCardDivStyle(winState != 0)}>
          <h1 style={totalStyle}>Total = {dealerVisibleTotal}</h1>
          <div style={cardDivStyle}>
            {dealerCards.map((card, index) => (
              <div key={index} style={cardStyle}>
                <h1 style={cardTextStyle(index > 0)}>
                  [{!stay && index === 1 ? "?" : card}]
                </h1>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="btn"
          style={playButtonStyle(winState != 5)}
          disabled={bet <= 0 || winState === 5}
          onClick={handleBet}
        >
          <h1 style={playButtonTextStyle}>Play</h1>
        </button>
        <h1 style={handLableStyle}>Player </h1>
        <div style={totalAndCardDivStyle(winState != 0)}>
          <h1 style={totalStyle}>Total = {playerTotal}</h1>
          <div style={cardDivStyle}>
            {playerCards.map((card, index) => (
              <div key={index} style={cardStyle}>
                <h1 style={cardTextStyle(index > 0)}>[{card}]</h1>
              </div>
            ))}
          </div>
        </div>
      </div>
      {winState == 5 && (
        <div style={actionButtonDivStyle}>
          <button
            type="button"
            className="btn"
            style={actionButtonStyle}
            onClick={handleHit}
          >
            <h1 style={actionButtonTextStyle}>Hit</h1>
          </button>
          <button
            type="button"
            className="btn"
            style={actionButtonStyle}
            onClick={() => handleStay(playerCards)}
          >
            <h1 style={actionButtonTextStyle}>Stay</h1>
          </button>
        </div>
      )}
      <div style={gameStatusDivStyle}>
        {winState == 1 && <h1 style={gameStatusStyle("limegreen")}>Win</h1>}
        {winState == 2 && <h1 style={gameStatusStyle("red")}>Lose</h1>}
        {winState == 3 && <h1 style={gameStatusStyle("black")}>Push</h1>}
        {winState == 4 && <h1 style={gameStatusStyle("yellow")}>Black Jack</h1>}
      </div>
    </>
  );
}
