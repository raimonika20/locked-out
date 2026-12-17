/**
 * The mouse cursor, sad behind bars or happy once it is free.
 */
export function Prisoner({ isFree }: { isFree: boolean }) {
  const wall = isFree ? "bg-mint" : "bg-grape";
  const mouth = isFree ? "M7 39q7 8 13 1" : "M8 44q6-6 12 0";
  const hop = isFree ? "motion-safe:animate-hop" : "";
  const bars = isFree ? "-translate-y-full" : "";

  return (
    // Hidden from screen readers: the text on screen already tells the story.
    <div aria-hidden="true" className={`relative h-56 overflow-hidden ${wall}`}>
      <svg
        viewBox="-6 -4 60 84"
        className={`absolute inset-0 left-20 m-auto h-40 ${hop}`}
      >
        <path
          d="M0 0V64L15 50 26 74 37 69 26 46H46Z"
          className="fill-paper stroke-ink"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="29" r="2.8" className="fill-ink" />
        <circle cx="20" cy="33" r="2.8" className="fill-ink" />
        <path d={mouth} className="fill-none stroke-ink" strokeWidth="2.4" />
      </svg>

      {/* The bars stay on the page so they can slide, not vanish. */}
      <div
        className={`absolute inset-0 flex justify-evenly motion-safe:transition-transform motion-safe:duration-1000 ${bars}`}
      >
        <span className="w-2.5 bg-ink" />
        <span className="w-2.5 bg-ink" />
        <span className="w-2.5 bg-ink" />
        <span className="w-2.5 bg-ink" />
        <span className="w-2.5 bg-ink" />
      </div>
    </div>
  );
}
