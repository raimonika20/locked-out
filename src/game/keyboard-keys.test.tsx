import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { KeyboardKeys } from "./keyboard-keys";

afterEach(cleanup);

it("lights up a key only while it is pressed", () => {
  render(<KeyboardKeys />);
  const enterKey = screen.getByText("Enter");

  fireEvent.keyDown(window, { key: "Enter" });
  expect(enterKey.className).toContain("bg-tangerine");

  fireEvent.keyUp(window, { key: "Enter" });
  expect(enterKey.className).not.toContain("bg-tangerine");
});
