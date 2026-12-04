class Money {
  private balance: number;
  private bet: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
    this.bet = 50;
  }

  // Get the current balance
  getBalance(): number {
    return this.balance;
  }

  push() {
    this.balance += this.bet;
  }
  // Add money (like winnings)
  win() {
    this.balance += this.bet * 2;
  }

  blackJack() {
    this.balance += Math.round(this.bet * 2.5);
  }

  // Subtract money (like placing a bet)
  play(amount: number) {
    this.balance -= amount;
    this.bet = amount;
  }

  getBet(): number {
    return this.bet;
  }

  lose(num: number) {
    this.balance -= num;
  }

  gain(num: number) {
    this.balance += num;
  }

  checkBet(): boolean {
    if (this.bet <= this.balance) return true;
    return false;
  }
}

export default Money;
