import { useState, useEffect } from "react";
import Money from "../classes/Money";

function GameUi({
  app,
  AppSwitch,
  balance,
  updateBet,
  bet,
  winAmount,
  updateWinAmount,
}: {
  app: number;
  AppSwitch: (num: number) => void;
  money: Money;
  balance: number;
  updateBet: (num: number) => void;
  bet: number;
  winAmount: number | null;
  updateWinAmount: (num: number | null) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const limit = Math.max(0, app === 3 ? Math.floor(balance / 2) : balance);

  useEffect(() => {
    if (!winAmount) return;
    const timer = setTimeout(() => updateWinAmount(null), 1500);
    return () => clearTimeout(timer);
  }, [winAmount, updateWinAmount]);

  function changeBet(value: number) {
    const next = Math.min(limit, Math.max(0, value));
    setDraft(null);
    updateBet(next);
  }

  return (
    <header className="game-bar">
      <button className="back" onClick={() => AppSwitch(0)}>‹ Main Menu</button>
      <h1>{["", "Blackjack", "Roulette", "3 Card Poker", "Craps"][app]}</h1>
      <div className="balance">
        <small>Balance</small> ${balance.toLocaleString("en-US")}
        {!!winAmount && (
          <output className={winAmount > 0 ? "won" : "lost"}>
            {winAmount > 0 ? "+" : "−"}${Math.abs(winAmount)}
          </output>
        )}
      </div>
      <div className="wager">
        <label>Bet $
          <input type="number" inputMode="numeric" min={0} max={limit}
            value={draft ?? bet}
            onFocus={e => e.target.select()}
            onChange={e => {
              const raw = e.target.value;
              changeBet(Math.trunc(Number(raw)));
              if (!raw) setDraft("");
            }}
            onBlur={() => setDraft(null)}
          />
        </label>
        {[-500, -50, 50, 500].map(step => (
          <button key={step} disabled={step < 0 ? bet <= 0 : bet >= limit}
            onClick={() => changeBet(bet + step)}>
            {step > 0 ? "+" : "−"}${Math.abs(step)}
          </button>
        ))}
        <button title={app === 3 ? "Reserve half for the play bet" : "Maximum bet"} disabled={!limit || bet === limit} onClick={() => changeBet(limit)}>Max</button>
      </div>
    </header>
  );
}

export default GameUi;
