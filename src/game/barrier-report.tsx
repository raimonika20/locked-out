/**
 * Explains the cookie banner trick after a round.
 */
export function BarrierReport() {
  return (
    <section className="border-4 border-ink bg-mint p-4">
      <h3 className="text-xl font-bold">What locked you out?</h3>
      <p className="mt-2">
        <strong>The problem:</strong> the cookie banner covered the buttons, and
        Tab could not reach Close.
      </p>
      <p className="mt-2">
        <strong>The fix:</strong> make Close a real button, and never let a
        banner hide the spot the keyboard is on.
      </p>
    </section>
  );
}
