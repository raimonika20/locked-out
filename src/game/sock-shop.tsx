import { useState } from "react";
import { SockCard } from "./sock-card";

const MENU = ["New in", "Gifts", "Sale"];
const SOCKS = [
  { name: "Zigzag socks", cardColor: "bg-sun", sockColor: "fill-tangerine" },
  { name: "Dotty socks", cardColor: "bg-mint", sockColor: "fill-paper" },
  { name: "Grape socks", cardColor: "bg-bubblegum", sockColor: "fill-grape" },
];
const FOOTER = ["About us", "Stores"];

type ShopButtonProps = {
  children: string;
  onClick: () => void;
};

/**
 * One thing in the shop that the player can open.
 */
function ShopButton({ children, onClick }: ShopButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border-2 border-ink px-3 py-2 font-bold outline-offset-2 focus-visible:bg-sun focus-visible:outline-4 focus-visible:outline-ink"
    >
      {children}
    </button>
  );
}

/**
 * A cookie banner that covers the footer and ignores the keyboard.
 */
function CookieBanner({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute -inset-4 flex items-center justify-between gap-4 bg-ink p-4 text-paper">
      <p>We love cookies!</p>
      {/* Barrier on purpose: Tab skips a div, so only a mouse can close this. */}
      <div
        onClick={onClose}
        className="bg-tangerine px-4 py-2 font-bold text-ink"
      >
        Close
      </div>
    </div>
  );
}

/**
 * The pretend shop where the player looks for the returns policy.
 */
export function SockShop({ onEscape }: { onEscape: () => void }) {
  const [message, setMessage] = useState("Welcome! Socks for brave feet.");

  // Every item except the returns policy is a wrong turn.
  const showWrongTurn = (name: string) =>
    setMessage(`${name}? Nice, but that won't free the cursor!`);
  const [isBannerOpen, setIsBannerOpen] = useState(true);

  return (
    <div className="mt-4 grid gap-6 border-4 border-ink p-4">
      <p className="text-2xl font-bold">Toe-tally Socks</p>

      <div className="flex flex-wrap gap-3">
        {MENU.map((name) => (
          <ShopButton key={name} onClick={() => showWrongTurn(name)}>
            {name}
          </ShopButton>
        ))}
      </div>

      {/* role="status" makes screen readers read out each new message. */}
      <p role="status">{message}</p>

      <div className="grid grid-cols-3 gap-3">
        {SOCKS.map((sock) => (
          <SockCard
            key={sock.name}
            name={sock.name}
            cardColor={sock.cardColor}
            sockColor={sock.sockColor}
            onClick={() => showWrongTurn(sock.name)}
          />
        ))}
      </div>

      <div className="relative flex flex-wrap gap-3">
        {FOOTER.map((name) => (
          <ShopButton key={name} onClick={() => showWrongTurn(name)}>
            {name}
          </ShopButton>
        ))}
        <ShopButton onClick={onEscape}>Returns policy</ShopButton>
        {isBannerOpen && (
          <CookieBanner onClose={() => setIsBannerOpen(false)} />
        )}
      </div>
    </div>
  );
}
