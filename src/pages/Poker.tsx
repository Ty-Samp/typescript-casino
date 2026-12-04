import money from "../classes/Money";
import {
  giveCards,
  cardCompare,
  numToHand,
  handCheck,
} from "../components/PokerHelper";
import { useState, useEffect } from "react";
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
    if (bet * 2 <= money.getBalance()) {
      setLocalBet(bet);
      money.lose(bet);
      setWinState(1);
      updateBalance();
      setPlayerCards(giveCards());
      setDealerCards(giveCards());
    } else updateBet(money.getBalance() / 2);
  }

  function handleBet() {
    let moneyChange = 0;
    const hand = cardCompare(playerCards, dealerCards);
    console.log(hand);
    moneyChange += pairBetCheck();
    if (dealerMinimumCheck()) {
      if (hand > 0) {
        //Win
        setWinState(2);
        money.gain(localBet * 3); // Give 4x local bet minus second bet
        moneyChange += localBet * 2;
      } else if (hand < 0) {
        //Lose
        if (localBet > money.getBalance() - localBet) {
          console.log("test");
          updateBet(money.getBalance() - localBet);
        }
        console.log("test");
        money.lose(localBet); //Take Away Second Play bet
        setWinState(3);
        moneyChange += localBet * -2;
      } else {
        //Push
        money.gain(localBet); //Give back initial bet
        setWinState(4);
      }
      setBestHand(numToHand(hand));
    } else {
      money.gain(localBet * 2);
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
    updateWinAmount(pairBetCheck() + localBet * -1);
  }

  function handlePairBetClick() {
    if (pairBet == 0) {
      setPairBet(bet);
      money.lose(bet);
    } else {
      money.gain(pairBet);
      setPairBet(0);
    }
    updateBalance();
  }

  function pairBetCheck(): number {
    //Checks if user had a pair bet and returns apropriate winnings
    const values = [
      playerCards[0].getValue(),
      playerCards[1].getValue(),
      playerCards[2].getValue(),
    ];
    const suits = [
      playerCards[0].getSuit(),
      playerCards[1].getSuit(),
      playerCards[2].getSuit(),
    ];
    const hand = handCheck(values, suits);
    if (pairBet > 0) {
      if (hand == 15) {
        money.gain(pairBet);
        return pairBet;
      }
      if (hand == 16) {
        money.gain(pairBet * 2);
        return pairBet * 3;
      }
      if (hand == 17) {
        money.gain(pairBet * 5);
        return pairBet * 6;
      }
      if (hand == 18) {
        money.gain(pairBet * 29);
        return pairBet * 30;
      }
      if (hand == 19) {
        money.gain(pairBet * 39);
        return pairBet * 40;
      }
      if (money.getBalance() - pairBet < 0) {
        const temp = pairBet;
        setPairBet(0);
        return temp * -1;
      } else {
        money.lose(pairBet);
        return pairBet * -1;
      }
    }
    return 0;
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
            <button type="button" style={buttonStyle} onClick={handlePlay}>
              Play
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
