import money from "../classes/Money";
import {
  dealHands,
  cardCompare,
  numToHand,
  handCheck,
} from "../components/PokerHelper";
import { useState } from "react";
import PokerCards from "../classes/PokerCards";
import {
  buttonDivStyle,
  buttonStyle,
  cardDivStyle,
  cardStyle,
  gameStatusDivStyle,
  gameStatusStyle,
  mainDivStyle,
} from "../assets/styles/PokerStyles";

function Poker({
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
  const [playerCards, setPlayerCards] = useState<PokerCards[]>(() => []);
  const [dealerCards, setDealerCards] = useState<PokerCards[]>(() => []);
  const [winState, setWinState] = useState(0);
  const [localBet, setLocalBet] = useState(bet);
  const [bestHand, setBestHand] = useState("");
  const [pairBet, setPairBet] = useState(0);

  function handlePlay() {
    if (bet <= 0 || winState === 1) return;
    if (bet * 2 > money.getBalance()) {
      updateBet(Math.floor(money.getBalance() / 2));
      return;
    }
    // Reserve the play wager too so it cannot be spent at another table.
    setLocalBet(bet);
    money.lose(2 * bet);
    setWinState(1);
    updateWinAmount(0);
    updateBalance();
    const [player, dealer] = dealHands();
    setPlayerCards(player);
    setDealerCards(dealer);
  }

  function handleBet() {
    const hand = cardCompare(playerCards, dealerCards);
    let moneyChange = pairBetCheck();
    if (dealerMinimumCheck()) {
      if (hand > 0) {
        //Win
        setWinState(2);
        money.gain(localBet * 4);
        moneyChange += localBet * 2;
      } else if (hand < 0) {
        //Lose
        setWinState(3);
        moneyChange += localBet * -2;
      } else {
        //Push
        money.gain(localBet * 2);
        setWinState(4);
      }
      setBestHand(numToHand(hand));
    } else {
      money.gain(localBet * 3);
      setWinState(5);
      moneyChange += localBet; //Gives 2x initial bet becuase dealer requirement not met
    }
    updateBalance();
    updateWinAmount(moneyChange);
  }

  function dealerMinimumCheck(): boolean {
    const values = [
      dealerCards[0].getValue(),
      dealerCards[1].getValue(),
      dealerCards[2].getValue(),
    ];
    const suits = [
      dealerCards[0].getSuit(),
      dealerCards[1].getSuit(),
      dealerCards[2].getSuit(),
    ];
    if (handCheck(values, suits) > 11) return true;
    else return false;
  }

  function handleFold() {
    setWinState(0);
    money.gain(localBet);
    updateWinAmount(pairBetCheck() - localBet);
    updateBalance();
  }

  function handlePairBetClick() {
    if (pairBet == 0) {
      if (bet <= 0 || bet > money.getBalance()) return;
      setPairBet(bet);
      money.lose(bet);
    } else {
      money.gain(pairBet);
      setPairBet(0);
    }
    updateBalance();
  }

  function pairBetCheck(): number {
    if (!pairBet) return 0;
    const hand = handCheck(
      playerCards.map(card => card.getValue()),
      playerCards.map(card => card.getSuit())
    );
    const odds: Record<number, number> = { 15: 1, 16: 3, 17: 6, 18: 30, 19: 40 };
    setPairBet(0);
    if (!odds[hand]) return -pairBet;
    money.gain(pairBet * (1 + odds[hand]));
    return pairBet * odds[hand];
  }

  return (
    <>
      <div style={mainDivStyle}>
        <h1>Dealer </h1>
        <div style={cardDivStyle(winState != 0)}>
          {dealerCards.map((card, index) => (
            <div key={index} style={cardStyle}>
              {index > 0 && <h1>--</h1>}
              <h1>[</h1>
              {winState > 1 && (
                <h1 className={card.displaySuitClass()}>
                  {card.getSymbol()}
                  {card.displaySuit()}
                </h1>
              )}
              <h1>]</h1>
            </div>
          ))}
        </div>

        {winState == 3 && <h1>{bestHand}</h1>}
        <div style={buttonDivStyle}>
          {winState != 1 && (
            <button type="button" style={buttonStyle} disabled={!bet || money.getBalance() < 2} onClick={handlePlay}>
              {bet * 2 > money.getBalance() ? "Set Max Bet" : "Play"}
            </button>
          )}
          {winState != 1 && (
            <button
              type="button"
              style={buttonStyle}
              onClick={handlePairBetClick}
            >
              Pair Bet {pairBet > 0 && <span>${pairBet}</span>}
            </button>
          )}
          {winState === 1 && <span>Play wager reserved: ${localBet}</span>}
          {winState == 1 && (
            <button type="button" style={buttonStyle} onClick={handleBet}>
              Bet
            </button>
          )}
          {winState == 1 && (
            <button type="button" style={buttonStyle} onClick={handleFold}>
              Fold
            </button>
          )}
        </div>
        <h1>Player </h1>
        <div style={cardDivStyle(winState != 0)}>
          {playerCards.map((card, index) => (
            <div key={index} style={cardStyle}>
              {index > 0 && <h1>--</h1>}
              <h1>[</h1>
              {winState > 0 && (
                <h1 className={card.displaySuitClass()}>
                  {card.getSymbol()}
                  {card.displaySuit()}
                </h1>
              )}
              <h1>]</h1>
            </div>
          ))}
        </div>

        {winState == 2 && <h1>{bestHand}</h1>}
      </div>
      <div style={gameStatusDivStyle}>
        {winState == 2 && <h1 style={gameStatusStyle("limegreen")}>Win</h1>}
        {winState == 3 && <h1 style={gameStatusStyle("red")}>Lose</h1>}
        {winState == 4 && <h1 style={gameStatusStyle("black")}>Push</h1>}
        {winState == 5 && (
          <h1 style={gameStatusStyle("black")}>Dealer Doesn't Qualify</h1>
        )}
      </div>
    </>
  );
}

export default Poker;
