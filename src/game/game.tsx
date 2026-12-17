"use client";

import { useEffect, useReducer } from "react";
import { DesktopWindow } from "./desktop-window";
import { nextState, type GameEvent, type GameState } from "./game-state";
import { Prisoner } from "./prisoner";
import { ScreenHeading } from "./screen-heading";
import { ActionButton } from "./action-button";
import { SockShop } from "./sock-shop";
import { Clock } from "./clock";
import { BarrierReport } from "./barrier-report";
import { KeyboardKeys } from "./keyboard-keys";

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

  return (
    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <DesktopWindow title="Case file">
        <GameScreen state={state} dispatch={dispatch} />
      </DesktopWindow>
      <div className="contents lg:grid lg:content-start lg:gap-8">
        <DesktopWindow title="Mouse jail">
          <Prisoner isFree={state.status === "escaped"} />
        </DesktopWindow>
        <Clock state={state} />
      </div>
      <KeyboardKeys />
    </div>
  );
}

type GameScreenProps = {
  state: GameState;
  dispatch: (event: GameEvent) => void;
};

/**
 * The screen that matches what is happening in the round.
 */
function GameScreen({ state, dispatch }: GameScreenProps) {
  if (state.status === "playing") {
    return (
      <>
        <div className="mb-6 border-4 border-ink bg-sun p-4">
          <p className="font-bold">Your mission</p>
          <ScreenHeading key="playing">Open the returns policy</ScreenHeading>
          <p>Press Tab to move and Enter to open.</p>
        </div>

        {/* Help players who are still stuck after 20 seconds. */}
        {state.secondsLeft <= 40 && (
          <p className="mt-4 border-4 border-ink bg-mint p-4">
            <strong>Hint:</strong> Lost your outline? It&apos;s behind the
            cookie banner. Keep pressing Tab, then press Enter to find out where
            you are.
          </p>
        )}
        <SockShop onEscape={() => dispatch({ type: "reachedGoal" })} />
      </>
    );
  }

  if (state.status === "lockedOut") {
    return (
      <>
        <div className="mb-6 border-4 border-ink bg-sun p-4">
          <ScreenHeading key="lockedOut">Locked out!</ScreenHeading>
          <p>You ran out of time.</p>
        </div>
        <BarrierReport />
        <ActionButton onClick={() => dispatch({ type: "start" })}>
          Try again
        </ActionButton>
      </>
    );
  }

  if (state.status === "escaped") {
    return (
      <>
        <div className="mb-6 border-4 border-ink bg-sun p-4">
          <ScreenHeading key="escaped">Escaped!</ScreenHeading>
          <p>You escaped with {state.secondsLeft} seconds left.</p>
        </div>
        <BarrierReport />
        <ActionButton onClick={() => dispatch({ type: "start" })}>
          Play again
        </ActionButton>
      </>
    );
  }

  return (
    <>
      <p>The mouse cursor has been arrested! Only your keyboard can save it.</p>
      <p className="mt-4 border-4 border-ink bg-sun p-4 font-bold">
        Your mission: open the returns policy within 60 seconds.
      </p>
      <ActionButton onClick={() => dispatch({ type: "start" })}>
        Start
      </ActionButton>
    </>
  );
}
