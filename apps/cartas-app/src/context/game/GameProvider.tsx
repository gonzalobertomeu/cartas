import { useState } from "react";
import { GameContext } from "./GameContext";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [game, newGame] = useState<string>("escoba");

  return (
    <GameContext.Provider value={{ newGame, game }}>
      {children}
    </GameContext.Provider>
  );
}
