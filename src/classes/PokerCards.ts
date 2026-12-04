import { generateCard } from "../components/BlackJackHelpers";

class PokerCards {
  private value: number;
  private symbol: number | string;
  private suit: number;

  constructor() {
    this.value = Math.floor(Math.random() * 13) + 2;
    this.symbol = this.cardConvert();
    this.suit = Math.floor(Math.random() * 4) + 1;
  }
  tostring(): number {
    return this.getValue();
  }
  cardConvert(): number | string {
    switch (this.value) {
      case 14:
        return "A";
      case 13:
        return "K";
      case 12:
        return "Q";
      case 11:
        return "J";
      default:
        return this.value;
    }
  }

  getValue(): number {
    return this.value;
  }

  getSymbol(): number | string {
    return this.symbol;
  }

  getSuit(): number {
    return this.suit;
  }

  displaySuit() {
    let symbol = "?";
    if (this.suit == 1) {
      symbol = "♠";
    } else if (this.suit == 2) {
      symbol = "♣";
    } else if (this.suit == 3) {
      symbol = "♥";
    } else if (this.suit == 4) {
      symbol = "♦";
    }
    return symbol;
  }

  displaySuitClass() {
    if (this.suit == 1 || this.suit == 2) {
      return "text-dark";
    }
    return "text-danger";
  }
}

export default PokerCards;
