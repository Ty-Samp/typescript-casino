class RouletteNumber {
  public number: number;
  public bet: number;
  private red: boolean;
  private selected: boolean;

  constructor(num: number, Bet: number, Red: boolean) {
    this.number = num;
    this.bet = Bet;
    this.red = Red;
    this.selected = false;
  }
  click(bet?: number) {
    if (bet) this.bet = bet;
    else this.bet = 0;
    this.selected = !this.selected;
  }
  isRed() {
    return this.red;
  }
  isSelected() {
    return this.selected;
  }
  reset() {
    this.selected = false;
  }
}

export default RouletteNumber;
