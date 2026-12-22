import Money from "../classes/Money";

function MainMenu({
  AppSwitch,
  money,
}: {
  AppSwitch: (num: number) => void;
  money: Money;
}) {
  const games = ["Blackjack", "Roulette", "3 Card Poker", "Craps"];
  return (
    <main className="lobby">
      <div className="suits" aria-hidden="true">♠ ♥ ♦ ♣</div>
      <h1>React Practice Casino</h1>
      <p>Balance <strong>${money.getBalance().toLocaleString("en-US")}</strong></p>
      <h2>Select a game</h2>
      <div className="games">
        {games.map((game, i) => (
          <button key={game} onClick={() => AppSwitch(i + 1)}>
            <span aria-hidden="true">{["♠", "◉", "♦", "⚄"][i]}</span>
            {game}
          </button>
        ))}
      </div>
    </main>
  );
}

export default MainMenu;
