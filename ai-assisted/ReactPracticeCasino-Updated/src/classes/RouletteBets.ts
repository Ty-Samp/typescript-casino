class RouletteBets {
  private type: number;
  private selected: boolean;
  private bet: number;

  constructor(Type: number, Bet: number) {
    this.type = Type;
    this.bet = Bet;
    this.selected = false;
  }
  click(bet?: number) {
    if (bet) this.bet = bet;
    else this.bet = 0;
    this.selected = !this.selected;
  }
  isSelected() {
    return this.selected;
  }
  getType() {
    return this.type;
  }
  getBet() {
    return this.bet;
  }
}

export default RouletteBets;
