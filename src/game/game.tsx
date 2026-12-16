"use client";

import { useEffect, useReducer } from "react";
import { nextState } from "./game-state";
import { ScreenHeading } from "./screen-heading";

export function Game() {
  const [state, dispatch] = useReducer(nextState, { status: "ready" });

  const isPlaying = state.status === "playing";

  useEffect(() => {
    // Do not proceed when no round is running; the clock should stand still.
    if (!isPlaying) return;

    const timer = setInterval(() => dispatch({ type: "tick" }), 1000);

    // Stop the timer when the round ends.
    return () => clearInterval(timer);
  }, [isPlaying]);

  if (state.status === "playing") {
    return (
      <>
        <ScreenHeading key="playing">Find the way out</ScreenHeading>
        <p>{state.secondsLeft} seconds left</p>
        {/* Temporary: the sock shop will replace this button. */}
        <button type="button" onClick={() => dispatch({ type: "reachedGoal" })}>
          Escape
        </button>
      </>
    );
  }

  if (state.status === "lockedOut") {
    return (
      <>
        <ScreenHeading key="lockedOut">Locked out!</ScreenHeading>
        <p>You ran out of time.</p>
        <button type="button" onClick={() => dispatch({ type: "start" })}>
          Try again
        </button>
      </>
    );
  }

  if (state.status === "escaped") {
    return (
      <>
        <ScreenHeading key="escaped">Escaped!</ScreenHeading>
        <p>You escaped with {state.secondsLeft} seconds left.</p>
        <button type="button" onClick={() => dispatch({ type: "start" })}>
          Play again
        </button>
      </>
    );
  }

  return (
    <button type="button" onClick={() => dispatch({ type: "start" })}>
      Start
    </button>
  );
}
