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

function getComePointBets(bets: CrapsBets[]): number {
  return (
    bets[4].getComeBet() +
    bets[5].getComeBet() +
    bets[6].getComeBet() +
    bets[8].getComeBet() +
    bets[9].getComeBet() +
    bets[10].getComeBet()
  );
}

function getDontComePointBets(bets: CrapsBets[]): number {
  return (
    bets[4].getDontComeBet() +
    bets[5].getDontComeBet() +
    bets[6].getDontComeBet() +
    bets[8].getDontComeBet() +
    bets[9].getDontComeBet() +
    bets[10].getDontComeBet()
  );
}

export function getPlaceBetTotal(bets: CrapsBets[]): number {
  let total =
    bets[4].getBet() +
    bets[5].getBet() +
    bets[6].getBet() +
    bets[8].getBet() +
    bets[9].getBet() +
    bets[10].getBet();
  return total;
}

export function getWinState(
  total: number,
  winState: number,
  point: number
): number {
  if (total == 7) return 2;
  return 1;
}

export function getPoint(
  total: number,
  point: number,
  winState: number
): number {
  if (winState != 1) {
    if (total > 10 || total < 4 || total == 7) return 0;
    return total;
  }
  if (total == 7) return 0;
  if (total == point) return 0;
  return point;
}

export function updateBets(
  total: number,
  winState: number,
  oldWinState: number,
  crapsBets: CrapsBets[],
  point: number
): CrapsBets[] {
  let tempBets = [...crapsBets];

  function clearLineBets() {
    tempBets[0].clear();
    tempBets[1].clear();
    console.log("Clear Line Bets");
  }

  function clearComeBets() {
    //Clears ComePoints and associated bets from the board
    tempBets[4].setComeBet(0);
    tempBets[5].setComeBet(0);
    tempBets[6].setComeBet(0);
    tempBets[8].setComeBet(0);
    tempBets[9].setComeBet(0);
    tempBets[10].setComeBet(0);
    tempBets[4].setDontComeBet(0);
    tempBets[5].setDontComeBet(0);
    tempBets[6].setDontComeBet(0);
    tempBets[8].setDontComeBet(0);
    tempBets[9].setDontComeBet(0);
    tempBets[10].setDontComeBet(0);
  }

  function setComePoint() {
    // Updates Bets When Come Point Is Decided
    tempBets[total].setComeBet(tempBets[3].getBet());
    tempBets[3].clear();
  }

  function setDontComePoint() {
    //Updates bets when don't come point is decided
    tempBets[total].setDontComeBet(tempBets[7].getBet());
    tempBets[7].clear();
  }

  function updateComePointWin() {
    tempBets[total].setComeBet(0);
    tempBets[total].setDontComeBet(0);
  }

  function updateComeBetWin() {
    tempBets[3].clear();
    tempBets[7].clear();
  }

  if (winState == 2) {
    resetBoardUi(crapsBets, winState);
  }
  if (oldWinState == 1) {
    if (point == total) clearLineBets();
    if (total > 3 && total < 11 && total != 7) {
      updateComePointWin();
      if (tempBets[3].getBet() > 0) setComePoint();
      if (tempBets[7].getBet() > 0) setDontComePoint();
    }
    if (total > 10 || total < 4 || total == 7) {
      updateComeBetWin();
    }
  } else if (total > 10 || total < 4 || total == 7) clearLineBets();
  return tempBets;
}

export function betResults(
  total: number,
  winState: number,
  crapsBets: CrapsBets[],
  point: number,
  uiUpdate: boolean
): number {
  function placeBetCheck(): number {
    //Betting On individual numbers. Lose when 7 is rolled.
    if (total == 7) {
      if (uiUpdate) return getPlaceBetTotal(crapsBets) * -1;
      return 0;
    } else if (total > 3 && total < 11)
      return Math.round(crapsBets[total].getPlaceBet());
    return 0;
  }

  function pointCheck(): number {
    if (total == point) {
      if (uiUpdate) return crapsBets[0].getBet() - crapsBets[1].getBet();
      return crapsBets[0].getBet() * 2;
    }
    if (total == 7) {
      if (uiUpdate) return crapsBets[1].getBet() - crapsBets[0].getBet();
      return crapsBets[1].getBet() * 2;
    }
    return 0;
  }

  function comeBetCheck(): number {
    if (total == 7 || total == 11) {
      //Come Bet Wins Right Away
      if (uiUpdate) return crapsBets[3].getBet() - crapsBets[7].getBet();
      return crapsBets[3].getBet() * 2;
    } else if (total == 12 || total == 2 || total == 3) {
      //Come Bet Loses Right Away
      if (uiUpdate) return crapsBets[7].getBet() - crapsBets[3].getBet();
      return crapsBets[7].getBet() * 2;
    }
    return 0;
  }

  function comePointCheck(): number {
    if (total == 7) {
      if (uiUpdate)
        return getDontComePointBets(crapsBets) - getComePointBets(crapsBets);
      return getDontComePointBets(crapsBets) * 2;
    } else if (total > 3 && total < 11) {
      if (uiUpdate)
        return (
          crapsBets[total].getComeBet() - crapsBets[total].getDontComeBet()
        );
      return crapsBets[total].getComeBet() * 2;
    }
    return 0;
  }

  function passLineCheck(): number {
    if (total == 7 || total == 11) {
      if (uiUpdate) return crapsBets[0].getBet() - crapsBets[1].getBet();
      return crapsBets[0].getBet() * 2;
    } else if (total == 12 || total == 2 || total == 3) {
      if (uiUpdate) return crapsBets[1].getBet() - crapsBets[0].getBet();
      return crapsBets[1].getBet() * 2;
    }
    return 0;
  }

  function fieldCheck(): number {
    if (total < 5 || total > 8)
      if (total != 2 && total != 12) return crapsBets[2].getBet();
      else return crapsBets[2].getBet() * 2;
    return crapsBets[2].getBet() * -1;
  }

  if (winState != 1) {
    const win = passLineCheck() + fieldCheck() + placeBetCheck();
    if (uiUpdate) {
      console.log("passLinecheck:", passLineCheck());
      console.log("fieldCheck:", fieldCheck());
      console.log("placeBetCheck:", placeBetCheck());
    }
    return win;
  } else {
    const win =
      pointCheck() +
      fieldCheck() +
      placeBetCheck() +
      comeBetCheck() +
      comePointCheck();
    if (uiUpdate) {
      console.log("pointCheck:", pointCheck());
      console.log("fieldCheck:", fieldCheck());
      console.log("placeBetCheck:", placeBetCheck());
      console.log("comeBetCheck:", comeBetCheck());
      console.log("comePointCheck:", comePointCheck());
      console.log("come bet: ", crapsBets[3].getBet());
    }
    return win;
  }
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
  console.log("reset board");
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
