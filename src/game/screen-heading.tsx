import { useEffect, useRef } from "react";

/**
 * A heading that takes keyboard focus when its screen appears.
 */
export function ScreenHeading({ children }: { children: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The button the player pressed is gone, so move focus to the new screen.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  // -1 lets our code focus the heading without adding it to the Tab order.
  return (
    <h2 ref={headingRef} tabIndex={-1} className="w-fit text-3xl font-bold">
      {children}
    </h2>
  );
}
