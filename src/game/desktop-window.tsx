import type { ReactNode } from "react";

type DesktopWindowProps = {
  title: string;
  children: ReactNode;
};

/**
 * A retro computer window with a title bar.
 */
export function DesktopWindow({ title, children }: DesktopWindowProps) {
  return (
    <section className="border-4 border-ink bg-paper shadow-[8px_8px_0_var(--color-ink)]">
      <p className="border-b-4 border-ink bg-tangerine px-4 py-2 font-bold">
        {title}
      </p>
      <div className="p-6">{children}</div>
    </section>
  );
}
