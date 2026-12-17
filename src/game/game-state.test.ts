import { describe, expect, it } from "vitest";
import { nextState, ROUND_SECONDS, type GameState } from "./game-state";

describe("nextState", () => {
  it("starts a round with a full clock", () => {
    const ready: GameState = { status: "ready" };

    const result = nextState(ready, { type: "start" });

    expect(result).toEqual({ status: "playing", secondsLeft: ROUND_SECONDS });
  });

  it("takes one second off the clock on each tick", () => {
    const playing: GameState = { status: "playing", secondsLeft: 10 };

    const result = nextState(playing, { type: "tick" });

    expect(result).toEqual({ status: "playing", secondsLeft: 9 });
  });

  it("locks the player out when the last second ticks away", () => {
    const lastSecond: GameState = { status: "playing", secondsLeft: 1 };

    const result = nextState(lastSecond, { type: "tick" });

    expect(result).toEqual({ status: "lockedOut" });
  });

  it("lets the player escape and keeps the seconds left", () => {
    const playing: GameState = { status: "playing", secondsLeft: 10 };

    const result = nextState(playing, { type: "reachedGoal" });

    expect(result).toEqual({ status: "escaped", secondsLeft: 10 });
  });

  it("ignores the goal when the player is already locked out", () => {
    const lockedOut: GameState = { status: "lockedOut" };

    const result = nextState(lockedOut, { type: "reachedGoal" });

    expect(result).toEqual({ status: "lockedOut" });
  });

  it("ignores a tick after the player has escaped", () => {
    const escaped: GameState = { status: "escaped", secondsLeft: 10 };

    const result = nextState(escaped, { type: "tick" });

    expect(result).toEqual({ status: "escaped", secondsLeft: 10 });
  });

  it("starts a fresh round after the player is locked out", () => {
    const lockedOut: GameState = { status: "lockedOut" };

    const result = nextState(lockedOut, { type: "start" });

    expect(result).toEqual({ status: "playing", secondsLeft: ROUND_SECONDS });
  });

  it("ignores start while a round is already playing", () => {
    const playing: GameState = { status: "playing", secondsLeft: 10 };

    const result = nextState(playing, { type: "start" });

    expect(result).toEqual({ status: "playing", secondsLeft: 10 });
  });
});
