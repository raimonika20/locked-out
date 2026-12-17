/**
 * Turns seconds into clock text, so 59 becomes "00:59".
 */
export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  // Add a zero in front when there is only one digit.
  const minutesText = String(minutes).padStart(2, "0");
  const secondsText = String(seconds).padStart(2, "0");

  return `${minutesText}:${secondsText}`;
}
