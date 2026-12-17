type SockCardProps = {
  name: string;
  cardColor: string;
  sockColor: string;
  onClick: () => void;
};

/**
 * A button with a picture of one pair of socks.
 */
export function SockCard({
  name,
  cardColor,
  sockColor,
  onClick,
}: SockCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border-4 border-ink px-1 py-3 text-sm font-bold outline-offset-2 focus-visible:outline-4 focus-visible:outline-ink sm:text-base ${cardColor}`}
    >
      {/* Hidden from screen readers: the name below already says what it is. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 60 78"
        className="mx-auto h-16 sm:h-20"
      >
        <path
          d="M8 4H36V44L54 60Q60 74 48 74H32L8 50Z"
          className={`stroke-ink ${sockColor}`}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M8 15H36M8 25H36" className="stroke-ink" strokeWidth="4" />
      </svg>
      {name}
    </button>
  );
}
