import PokerCards from "../classes/PokerCards";

export function dealHands() {
  const deck = Array.from({ length: 52 }, (_, i) =>
    new PokerCards(2 + (i % 13), 1 + Math.floor(i / 13))
  );
  const draw = () => deck.splice(Math.floor(Math.random() * deck.length), 1)[0];
  return [[draw(), draw(), draw()], [draw(), draw(), draw()]];
}

// Compare category first, followed by every relevant tie breaker.
function rank(values: number[], suits: number[]): number[] {
  const [a, b, c] = [...values].sort((x, y) => y - x);
  const flush = suits.every(suit => suit === suits[0]);
  const lowAce = a === 14 && b === 3 && c === 2;
  if (lowAce || (a === b + 1 && b === c + 1)) {
    return [flush ? 19 : 17, lowAce ? 3 : a];
  }
  if (a === c) return [18, a];
  if (flush) return [16, a, b, c];
  if (a === b || b === c) return [15, b, a === b ? c : a];
  return [a, b, c];
}

export function handCheck(values: number[], suits: number[]) {
  return rank(values, suits)[0];
}

export function cardCompare(player: PokerCards[], dealer: PokerCards[]): number {
  const score = (cards: PokerCards[]) =>
    rank(cards.map(card => card.getValue()), cards.map(card => card.getSuit()));
  const p = score(player);
  const d = score(dealer);
  for (let i = 0; i < p.length; i++) {
    if (p[i] !== d[i]) return p[i] > d[i] ? p[0] : -d[0];
  }
  return 0;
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
