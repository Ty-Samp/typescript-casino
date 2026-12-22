import CrapsBets from "../classes/CrapsBets";

export function diceRoll(): number {
  const roll = Math.floor(Math.random() * 6) + 1;
  return roll;
}

export function getDefaultCrapsBets(): CrapsBets[] {
  return [
    new CrapsBets(0), //Pass Line
    new CrapsBets(1), //Dont Pass
    new CrapsBets(2), //Field
    new CrapsBets(3), //Come
    new CrapsBets(4, 9 / 5), //Number 4
    new CrapsBets(5, 7 / 5), //Number 5
    new CrapsBets(6, 7 / 6), //Number 6
    new CrapsBets(7), //Don't Come
    new CrapsBets(8, 7 / 6), //Number 8
    new CrapsBets(9, 7 / 5), //Number 9
    new CrapsBets(10, 9 / 5), //Number 10
  ];
}

const points = [4, 5, 6, 8, 9, 10];

export function settleRoll(total: number, point: number, bets: CrapsBets[]) {
  // Wagers were debited on placement. Credit returns the stake plus profit.
  let credit = 0;
  let net = 0;
  function settle(stake: number, odds: number) {
    net += stake * odds;
    credit += stake * (1 + odds);
  }

  function openingRoll(pass: number, dont: number) {
    const win = total === 7 || total === 11;
    settle(bets[pass].getBet(), win ? 1 : -1);
    settle(bets[dont].getBet(), total === 12 ? 0 : win ? -1 : 1);
    bets[pass].clear();
    bets[dont].clear();
  }

  const isPointNumber = points.includes(total);
  let nextPoint = point;
  if (!point) {
    if (isPointNumber) nextPoint = total;
    else openingRoll(0, 1);
  } else if (total === point || total === 7) {
    settle(bets[0].getBet(), total === point ? 1 : -1);
    settle(bets[1].getBet(), total === 7 ? 1 : -1);
    bets[0].clear();
    bets[1].clear();
    nextPoint = 0;
  }

  const field = total === 2 || total === 12 ? 2 : total < 5 || total > 8 ? 1 : -1;
  settle(bets[2].getBet(), field);
  bets[2].clear();

  for (const n of points) {
    if (total !== n && total !== 7) continue;
    const box = bets[n];
    settle(box.getComeBet(), total === n ? 1 : -1);
    settle(box.getDontComeBet(), total === 7 ? 1 : -1);
    box.setComeBet(0);
    box.setDontComeBet(0);
    // Place wagers stay up after a hit and are off on come-out rolls.
    if (point && total === 7) {
      settle(box.getBet(), -1);
      box.clear();
    } else if (point) {
      const profit = Math.round(box.getPlaceBet());
      credit += profit;
      net += profit;
    }
  }

  // Move new Come bets only after resolving any old ones on this number.
  if (point && isPointNumber) {
    bets[total].setComeBet(bets[3].getBet());
    bets[total].setDontComeBet(bets[7].getBet());
    bets[3].clear();
    bets[7].clear();
  } else if (point) {
    openingRoll(3, 7);
  }
  return { credit, net, nextPoint };
}

export function resetBoardUi(
  crapsBets: CrapsBets[],
  winState: number
): CrapsBets[] {
  const tempBets = [...crapsBets];
  for (let i = 0; i < 11; i++) {
    if (winState != 1) tempBets[i].clear();
    else if (i > 1) tempBets[i].clear();
  }
  return tempBets;
}

export function refundBoardBets(
  crapsBets: CrapsBets[],
  winState: number
): number {
  const tempBets = [...crapsBets];
  let refund = 0;
  for (let i = 0; i < 11; i++) {
    if (winState != 1) refund += tempBets[i].getBet();
    else if (i > 1) refund += tempBets[i].getBet();
  }
  return refund;
}
