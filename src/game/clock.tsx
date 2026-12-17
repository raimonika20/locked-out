import { formatTime } from "./format-time";
import { ROUND_SECONDS, type GameState } from "./game-state";

/**
 * The seconds the clock should show for this state.
 */
function secondsOnClock(state: GameState): number {
  // These two states do not store any seconds.
  if (state.status === "ready") return ROUND_SECONDS;
  if (state.status === "lockedOut") return 0;

  return state.secondsLeft;
}

/**
 * The big countdown under the jail.
 */
export function Clock({ state }: { state: GameState }) {
  const secondsLeft = secondsOnClock(state);

  return (
    // On phones the clock goes first, so the player can always see it.
    <div className="order-first bg-ink p-5 text-paper lg:order-none">
      <p>Time until lockup</p>
      <p className="text-6xl font-bold tabular-nums text-sun">
        {formatTime(secondsLeft)}
      </p>
    </div>
  );
}
