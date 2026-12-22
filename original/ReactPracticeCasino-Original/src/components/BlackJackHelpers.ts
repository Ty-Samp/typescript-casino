export function generateCard() {
  const number = Math.floor(Math.random() * 13) + 1; // 1 through 13
  let symbol = "";

  switch (number) {
    case 1:
      symbol = "A";
      break;
    case 11:
      symbol = "J";
      break;
    case 12:
      symbol = "Q";
      break;
    case 13:
      symbol = "K";
      break;
    default:
      symbol = number.toString();
  }

  return symbol;
}

export function cardToValue(value: string | number): number {
  switch (value) {
    case "A":
      return 11;
    case "J":
    case "Q":
    case "K":
      return 10;
    default:
      return Number(value);
  }
}
