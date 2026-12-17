export const ROUND_SECONDS = 60;

export type GameState =
  | { status: "ready" }
  | { status: "playing"; secondsLeft: number }
  | { status: "escaped"; secondsLeft: number }
  | { status: "lockedOut" };

export type GameEvent =
  | { type: "start" }
  | { type: "tick" }
  | { type: "reachedGoal" };

/**
 * Returns the state that follows when an event happens.
 */
export function nextState(state: GameState, event: GameEvent): GameState {
  // The player pressed Start, so begin a round with a full clock.
  if (event.type === "start" && state.status !== "playing") {
    return { status: "playing", secondsLeft: ROUND_SECONDS };
  }

  // That tick used up the last second, so lock the player out.
  if (state.status === "playing" && event.type === "tick" && state.secondsLeft <= 1) {
    return { status: "lockedOut" };
  }

  // One second passed, so take it off the clock.
  if (state.status === "playing" && event.type === "tick") {
    return { status: "playing", secondsLeft: state.secondsLeft - 1 };
  }

  // The player reached the goal, so escape and keep the seconds left.
  if (state.status === "playing" && event.type === "reachedGoal") {
    return { status: "escaped", secondsLeft: state.secondsLeft };
  }

  // Nothing else matched, so the game stays as it is.
  return state;
}
