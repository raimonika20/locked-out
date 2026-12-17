type ActionButtonProps = {
  children: string;
  onClick: () => void;
};

/**
 * The big orange button for the main action on a screen.
 */
export function ActionButton({ children, onClick }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-6 border-4 border-ink bg-tangerine px-8 py-3 text-xl font-bold outline-offset-4 focus-visible:outline-4 focus-visible:outline-ink"
    >
      {children}
    </button>
  );
}
