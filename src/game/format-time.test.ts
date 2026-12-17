import { describe, expect, it } from "vitest";
import { formatTime } from "./format-time";

describe("formatTime", () => {
  it("shows a full minute", () => {
    expect(formatTime(60)).toBe("01:00");
  });

  it("shows seconds under a minute", () => {
    expect(formatTime(59)).toBe("00:59");
  });

  it("adds a zero in front of a single digit", () => {
    expect(formatTime(5)).toBe("00:05");
  });
});
