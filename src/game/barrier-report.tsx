/**
 * Explains the cookie banner trick after a round.
 */
export function BarrierReport() {
  return (
    <section className="border-4 border-ink bg-mint p-4">
      <h3 className="text-xl font-bold">Why was that so hard?</h3>
      <p className="mt-2">
        <strong>What happened:</strong> a cookie banner covered the returns
        policy. A mouse could close it, but the Tab key skipped its Close
        button.
      </p>
      <p className="mt-2">
        <strong>Why it matters:</strong> many people can&apos;t use a mouse. On
        a real website, they could be stuck.
      </p>
      <p className="mt-2">
        <strong>How to fix it:</strong> let Tab reach Close, and don&apos;t let
        banners cover other buttons. In code, use a <code>&lt;button&gt;</code>{" "}
        instead of a <code>&lt;div&gt;</code>.
      </p>
    </section>
  );
}
