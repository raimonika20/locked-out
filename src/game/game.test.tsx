import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Game } from "./game";

function press(name: string) {
  const button = screen.getByRole("button", { name });
  fireEvent.click(button);
}

function waitSeconds(seconds: number) {
  act(() => vi.advanceTimersByTime(seconds * 1000));
}

describe("Game", () => {
  beforeEach(() => {
    // Use a pretend clock so the tests do not wait for real seconds.
    vi.useFakeTimers();
    render(<Game />);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("counts down after the player presses Start", () => {
    press("Start");
    waitSeconds(3);

    const clock = screen.getByText("00:57");

    expect(clock).toBeTruthy();
  });

  it("locks the player out and moves focus when time runs out", () => {
    press("Start");
    waitSeconds(60);

    const heading = screen.getByRole("heading", { name: "Locked out!" });

    expect(document.activeElement).toBe(heading);
  });

  it("lets the player escape and shows the seconds left", () => {
    press("Start");
    waitSeconds(5);
    press("Returns policy");

    const message = screen.getByText("You escaped with 55 seconds left.");

    expect(message).toBeTruthy();
  });

  it("keeps the cookie banner's Close out of the keyboard's reach", () => {
    press("Start");

    const closeText = screen.getByText("Close");
    const closeButton = screen.queryByRole("button", { name: "Close" });

    expect(closeText).toBeTruthy();
    expect(closeButton).toBeNull();
  });

  it("shows a hint after 20 seconds", () => {
    press("Start");
    waitSeconds(19);
    expect(screen.queryByText("Hint:")).toBeNull();

    waitSeconds(1);
    expect(screen.getByText("Hint:")).toBeTruthy();
  });

  it("explains the barrier after the player wins", () => {
    press("Start");
    press("Returns policy");

    const report = screen.getByText("Why was that so hard?");

    expect(report).toBeTruthy();
  });

  it("explains the barrier after the player loses", () => {
    press("Start");
    waitSeconds(60);

    const report = screen.getByText("Why was that so hard?");

    expect(report).toBeTruthy();
  });

  it("starts a new round at 60 seconds after Try again", () => {
    press("Start");
    waitSeconds(60);
    press("Try again");

    const clock = screen.getByText("01:00");

    expect(clock).toBeTruthy();
  });
});
