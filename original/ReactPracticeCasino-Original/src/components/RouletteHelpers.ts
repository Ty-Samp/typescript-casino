import RouletteNumber from "../classes/RouletteNumber";
import RouletteBets from "../classes/RouletteBets";

const redNumbers = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];

export function redCheck(num: number): boolean {
  return redNumbers.includes(num);
}

export function defaultNumbers(): RouletteNumber[] {
  return Array.from(
    { length: 36 },
    (_, i) => new RouletteNumber(i + 1, 0, redCheck(i + 1))
  );
}

export function defaultBets(): RouletteBets[] {
  return [
    new RouletteBets(1, 0),
    new RouletteBets(2, 0),
    new RouletteBets(3, 0),
    new RouletteBets(4, 0),
  ];
}

export function getTotalBet(
  numBet: RouletteNumber[],
  otherBet: RouletteBets[]
): number {
  let total = 0;
  numBet.forEach((num) => {
    total += num.bet;
  });
  otherBet.forEach((type) => {
    total += type.getBet();
  });
  return total;
}
