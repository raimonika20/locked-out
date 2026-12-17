"use client";

// PROTOTYPE: the Night Shift look, kept as an idea for a later level.

import { useEffect, useReducer, useState, type FocusEvent } from "react";
import { nextState, ROUND_SECONDS } from "@/game/game-state";
import { ScreenHeading } from "@/game/screen-heading";

const SOCKS = ["Moon socks", "Ghost socks", "Owl socks"];
const BATTERY_CELLS = 6;
const BUTTON =
  "border-2 border-[#11110f] px-4 py-3 text-left outline-offset-4 focus-visible:outline-4 focus-visible:outline-[#b3470b]";

export default function NightShift() {
  const [state, dispatch] = useReducer(nextState, { status: "ready" });
  const [beam, setBeam] = useState({ x: 160, y: 120, size: 240 });
  const isPlaying = state.status === "playing";

  useEffect(() => {
    // Do not proceed when no round is running; the battery should not drain.
    if (!isPlaying) return;

    const timer = setInterval(() => dispatch({ type: "tick" }), 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Point the torch at whatever the keyboard has just selected.
  function aimTorch(event: FocusEvent<HTMLElement>) {
    const room = event.currentTarget.getBoundingClientRect();
    const target = event.target.getBoundingClientRect();

    setBeam({
      x: target.left - room.left + target.width / 2,
      y: target.top - room.top + target.height / 2,
      size: Math.max(target.width + 90, 220),
    });
  }

  const start = () => dispatch({ type: "start" });

  if (state.status === "playing") {
    const cellsLeft = Math.ceil((state.secondsLeft / ROUND_SECONDS) * BATTERY_CELLS);

    return (
      <main className="flex min-h-screen flex-col bg-[#11110f] font-mono text-[#f4e9c4]">
        <div className="flex flex-wrap items-center justify-between gap-4 p-6">
          <p className="text-xl font-bold">Find the returns policy</p>
          <div className="flex items-center gap-3">
            <p className="text-xl font-bold tabular-nums">{state.secondsLeft}s</p>
            <div aria-hidden="true" className="flex gap-1 border-4 border-[#f4e9c4] p-1">
              {Array.from({ length: BATTERY_CELLS }, (_, cell) => (
                <span
                  key={cell}
                  className={`h-5 w-4 ${cell < cellsLeft ? "bg-[#e8a33d]" : "bg-transparent"}`}
                />
              ))}
            </div>
          </div>
        </div>

        <section
          onFocus={aimTorch}
          className="relative flex-1 overflow-hidden bg-[#f4e9c4] p-6 text-[#11110f] sm:p-10"
        >
          <div className="w-fit text-2xl font-bold">
            <ScreenHeading key="playing">Toe-tally Socks</ScreenHeading>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {SOCKS.map((name) => (
              <button key={name} type="button" className={`${BUTTON} min-h-36 font-bold`}>
                <span aria-hidden="true" className="mb-3 block text-5xl">🧦</span>
                {name}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-4">
            <button type="button" className={BUTTON}>About us</button>
            <button type="button" className={BUTTON}>Stores</button>
            <button
              type="button"
              className={BUTTON}
              onClick={() => dispatch({ type: "reachedGoal" })}
            >
              Returns policy
            </button>
            <button type="button" className={BUTTON}>Contact</button>
          </div>

          {/* The circle is clear; its huge shadow is the darkness around it. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-1/2 rounded-full shadow-[0_0_0_300vmax_rgb(17_17_15/0.96)] motion-safe:transition-all motion-safe:duration-300"
            style={{ left: beam.x, top: beam.y, width: beam.size, height: beam.size }}
          />
        </section>
      </main>
    );
  }

  const hasEscaped = state.status === "escaped";
  const look = hasEscaped ? "bg-[#f4e9c4] text-[#11110f]" : "bg-[#11110f] text-[#f4e9c4]";

  return (
    <main className={`flex min-h-screen flex-col items-start justify-center gap-6 p-8 font-mono sm:p-16 ${look}`}>
      {state.status === "ready" && (
        <>
          <h1 className="text-5xl font-bold">Night Shift</h1>
          <p className="max-w-md text-lg">
            The power is out. Your keyboard is the torch. Find the returns policy
            before the battery dies.
          </p>
        </>
      )}
      {state.status === "lockedOut" && (
        <div className="text-4xl font-bold">
          <ScreenHeading key="lockedOut">The battery died.</ScreenHeading>
        </div>
      )}
      {state.status === "escaped" && (
        <>
          <div className="text-4xl font-bold">
            <ScreenHeading key="escaped">Lights on. You made it!</ScreenHeading>
          </div>
          <p className="text-lg">You escaped with {state.secondsLeft} seconds left.</p>
        </>
      )}
      <button
        type="button"
        onClick={start}
        className="bg-[#e8a33d] px-8 py-4 text-xl font-bold text-[#11110f] outline-offset-4 focus-visible:outline-4 focus-visible:outline-current"
      >
        {state.status === "ready" ? "Switch on the torch" : "Play again"}
      </button>
    </main>
  );
}
