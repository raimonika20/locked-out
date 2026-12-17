import { useEffect, useState } from "react";

const KEYS = ["Tab", "Shift + Tab", "Enter"];

/**
 * Drawn keys that light up when the player presses the real ones.
 */
export function KeyboardKeys() {
  const [pressedKey, setPressedKey] = useState("");

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const isShiftTab = event.shiftKey && event.key === "Tab";
      setPressedKey(isShiftTab ? "Shift + Tab" : event.key);
    };
    const release = () => setPressedKey("");

    window.addEventListener("keydown", press);
    window.addEventListener("keyup", release);
    // Tab can jump out of the page, and then the browser never sends keyup.
    window.addEventListener("blur", release);

    // Stop listening when the keys leave the page.
    return () => {
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", release);
    };
  }, []);

  return (
    <div aria-hidden="true" className="flex flex-wrap gap-4 font-bold">
      {KEYS.map((key) => (
        <span
          key={key}
          className={`rounded-lg border-4 border-ink px-5 py-3 ${pressedKey === key ? "bg-tangerine" : "bg-paper"}`}
        >
          {key}
        </span>
      ))}
    </div>
  );
}
