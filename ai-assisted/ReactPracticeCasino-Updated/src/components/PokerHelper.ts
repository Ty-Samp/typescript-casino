import PokerCards from "../classes/PokerCards";

export function giveCards(): PokerCards[] {
  return [new PokerCards(), new PokerCards(), new PokerCards()];
}

export function cardCompare(
  Player: PokerCards[],
  Dealer: PokerCards[]
): number {
  const pValues = [
    Player[0].getValue(),
    Player[1].getValue(),
    Player[2].getValue(),
  ];
  const pSuits = [
    Player[0].getSuit(),
    Player[1].getSuit(),
    Player[2].getSuit(),
  ];
  const dValues = [
    Dealer[0].getValue(),
    Dealer[1].getValue(),
    Dealer[2].getValue(),
  ];
  const dSuits = [
    Dealer[0].getSuit(),
    Dealer[1].getSuit(),
    Dealer[2].getSuit(),
  ];
  let playerHandCheck = handCheck(pValues, pSuits);
  let dealerHandCheck = handCheck(dValues, dSuits);

  if (playerHandCheck > dealerHandCheck) return playerHandCheck;
  if (dealerHandCheck > playerHandCheck) return dealerHandCheck * -1;
  if (splitPotCheck(playerHandCheck, pValues, dValues) == 0)
    return dealerHandCheck * -1; //Hand is negative so the winner and hand type is one number
  if (splitPotCheck(playerHandCheck, pValues, dValues) == 1)
    return playerHandCheck; //Win
  return 0; //Push
}

function straightCheck(cards: number[]): boolean {
  const cardCopy = cards.sort((a, b) => b - a);
  if (cardCopy[2] + 1 == cardCopy[1]) {
    if (cardCopy[2] == 2 && cardCopy[0] == 14) return true; //Checks for low ace straight
    if (cardCopy[1] + 1 == cardCopy[0]) return true;
  }
  return false;
}

function tripsAndFlushCheck(cards: number[]): boolean {
  if (cards[0] == cards[1] && cards[1] == cards[2]) return true;
  return false;
}

function pairCheck(cards: number[]): boolean {
  if (cards[0] == cards[1] || cards[1] == cards[2] || cards[0] == cards[2])
    return true;
  return false;
}

function highCardCheck(cards: number[]): number {
  const cardCopy = cards.sort((a, b) => b - a);
  return cardCopy[0];
}

export function handCheck(values: number[], suits: number[]) {
  if (straightCheck(values) && tripsAndFlushCheck(suits)) return 19;
  if (tripsAndFlushCheck(values)) return 18;
  if (straightCheck(values)) return 17;
  if (tripsAndFlushCheck(suits)) return 16;
  if (pairCheck(values)) return 15;
  return highCardCheck(values);
}

function splitPotCheck(
  hand: number,
  pValues: number[],
  dValues: number[]
): number {
  if (hand == 15) {
    // Checks Same Pair Win
    let pPair;
    let dPair;
    let pNonPair;
    let dNonPair;
    if (pValues[0] == pValues[1]) {
      pNonPair = pValues[2];
      pPair = pValues[1];
    } else if (pValues[1] == pValues[2]) {
      pNonPair = pValues[0];
      pPair = pValues[2];
    } else {
      pNonPair = [1];
      pPair = pValues[0];
    }

    if (dValues[0] == dValues[1]) {
      dNonPair = dValues[2];
      dPair = dValues[1];
    } else if (dValues[1] == dValues[2]) {
      dNonPair = dValues[0];
      dPair = dValues[2];
    } else {
      dNonPair = [1];
      dPair = dValues[0];
    }

    if (dPair > pPair) return 0; //Lose
    else if (pPair > dPair) return 1; //Win
    else if (dNonPair > pNonPair) return 0; //Lose
    else if (pNonPair > dNonPair) return 1; //Win
    else return 2; //Split
  }
  if (hand < 15) {
    //Checks HighCards
    const pCopy = pValues.sort((a, b) => b - a);
    const dCopy = dValues.sort((a, b) => b - a);
    if (pCopy[0] > dCopy[0]) return 1; //Win
    if (pCopy[0] < dCopy[0]) return 0; //Lose
    if (pCopy[1] > dCopy[1]) return 1; //Win
    if (pCopy[1] < dCopy[1]) return 0; //Lose
    if (pCopy[2] > dCopy[2]) return 1; //Win
    if (pCopy[2] < dCopy[2]) return 0; //Lose
  } //Checks for Highcard when both hands are better than pair
  if (highCardCheck(pValues) > highCardCheck(dValues)) return 1; //Win
  if (highCardCheck(pValues) < highCardCheck(dValues)) return 0; //Lose
  return 2; //Tie
}

export function numToHand(num: number): string {
  num = Math.abs(num);
  switch (num) {
    case 19:
      return "Straight Flush!";
    case 18:
      return "Trips!";
    case 17:
      return "Straight!";
    case 16:
      return "Flush!";
    case 15:
      return "Pair";
    default:
      return cardNumToSymbol(num) + " High Card";
  }
}

function cardNumToSymbol(num: number): string {
  switch (num) {
    case 14:
      return "A";
    case 13:
      return "K";
    case 12:
      return "Q";
    case 11:
      return "J";
    default:
      return num.toString();
  }
}
