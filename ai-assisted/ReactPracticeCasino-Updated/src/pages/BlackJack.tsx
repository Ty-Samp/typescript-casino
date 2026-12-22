import { useState } from "react";
import { generateCard, cardToValue } from "../components/BlackJackHelpers";
import Money from "../classes/Money";
import GameUi from "../components/GameUi";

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

  const [gameBet, setGameBet] = useState(0);
  const [winState, setWinState] = useState(0);
  const playerTotal = sumCards(playerCards);
  const dealerVisibleTotal = stay
    ? sumCards(dealerCards)
    : dealerCards.length ? cardToValue(dealerCards[0]) : 0;

  const handleHit = () => {
    // Generate the new card first
    const newCard = generateCard();

    // Update player cards state
    setPlayerCards((prev) => {
      const next = [...prev, newCard];
      const total = sumCards(next);

      if (total > 21) {
        // Player busted
        setWinState(2);
        updateWinAmount(money.getBet() * -1);
      } else if (total === 21) {
        // 21 with 3+ cards → just stay
        setTimeout(() => handleStay(next), 0);
      }
      return next;
    });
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
      money.win(); // return bet
      updateBet(money.getBet());
      updateWinAmount(0);
    } else if (playerTotal === 21) {
      setWinState(4); // blackjack
      money.blackJack();
      updateBet(money.getBet());
      updateWinAmount(Math.round(money.getBet() * 1.5));
    } else {
      setWinState(1); // win
      money.win();
      updateWinAmount(money.getBet());
      updateBet(money.getBet());
    }
    updateBalance();
    setDealerCards(dealerHand); // update dealer once
  };

  const handleBet = () => {
    if (bet <= money.getBalance()) {
      const playercards = [generateCard(), generateCard()];
      setDealerCards([generateCard(), generateCard()]);
      setPlayerCards(playercards);
      setWinState(5);
      money.play(bet);
      console.log(bet);
      setStay(false);
      if (sumCards(playercards) == 21) {
        setWinState(4);
        money.blackJack();
        updateWinAmount(Math.round(money.getBet() * 1.5));
      }
    }
    updateBalance();
    betCheck();
  };

  function betCheck() {
    console.log(money.getBalance());
    if (bet > money.getBalance()) updateBet(money.getBalance());
  }

  return (
    <>
      <div className="blackjack">
        <h1 className="handLabel">Dealer </h1>

        <div className="hand" hidden={winState === 0}>
          <h1 className="total">Total = {dealerVisibleTotal}</h1>
          <div className="cards">
            {dealerCards.map((card, index) => (
              <div key={index} className="playing-card">
                <h1>
                  {!stay && index === 1 ? "?" : card}
                </h1>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="primary" hidden={winState === 5}
          onClick={handleBet}
        >
          <h1 className="playButtonText">Play</h1>
        </button>
        {winState == 5 && (
          <div className="actionButtonDiv">
            <button
              type="button"
              className="actionButton"
              onClick={handleHit}
            >
              <h1 className="actionButtonText">Hit</h1>
            </button>
            <button
              type="button"
              className="actionButton"
              onClick={() => handleStay(playerCards)}
            >
              <h1 className="actionButtonText">Stay</h1>
            </button>
          </div>
        )}
        <h1 className="handLabel">Player </h1>
        <div className="hand" hidden={winState === 0}>
          <h1 className="total">Total = {playerTotal}</h1>
          <div className="cards">
            {playerCards.map((card, index) => (
              <div key={index} className="playing-card">
                <h1>{card}</h1>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="gameStatusDiv">
        {winState == 1 && <h1 className="won">Win</h1>}
        {winState == 2 && <h1 className="lost">Lose</h1>}
        {winState == 3 && <h1 className="neutral">Push</h1>}
        {winState == 4 && <h1 className="neutral">Black Jack</h1>}
      </div>
    </>
  );
}
