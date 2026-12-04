import money from "./Money";

class CrapsBets {
  private type: number;
  private bet: number;
  private selected: boolean;
  private winRate: number | null;
  private comebet: number;
  private dontComeBet: number;

  constructor(Type: number, WinRate?: number) {
    this.type = Type;
    this.bet = 0;
    this.selected = false;
    this.winRate = WinRate ?? null;
    this.comebet = 0;
    this.dontComeBet = 0;
  }

  isClicked(Bet?: number) {
    if (Bet) this.bet = Bet;
    else this.bet = 0;
    this.selected = !this.selected;
  }
  isSelected() {
    return this.selected;
  }
  getType() {
    return this.type;
  }
  getPlaceBet() {
    if (this.winRate) return this.bet * this.winRate;
    return 0;
  }
  getBet() {
    return this.bet;
  }
  getComeBet() {
    return this.comebet;
  }
  setBet(num: number) {
    this.bet = num;
  }
  setComeBet(num: number) {
    this.comebet = num;
  }
  setDontComeBet(num: number) {
    this.dontComeBet = num;
  }
  getDontComeBet() {
    return this.dontComeBet;
  }
  clear() {
    this.bet = 0;
    this.selected = false;
  }
}
export default CrapsBets;
