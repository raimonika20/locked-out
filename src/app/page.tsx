import { Game } from "@/game/game";
import { DesktopWindow } from "@/game/desktop-window";

export default function Home() {
  return (
    <main className="min-h-screen bg-desk p-6 font-mono text-ink">
      <h1 className="mb-6 text-4xl font-bold">Locked Out</h1>
      <div className="max-w-xl">
        <DesktopWindow title="Mouse Jail">
          <Game />
        </DesktopWindow>
      </div>
    </main>
  );
}
