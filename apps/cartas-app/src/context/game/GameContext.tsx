import { createContext, useContext } from "react";

type GameContextType = {
  newGame: (gameMode: string) => void;
  game: string;
};
export const GameContext = createContext<GameContextType | undefined>(
  undefined,
);

export function useGameContext() {
  const context = useContext(GameContext);
  if (context == undefined) {
    throw new Error("Using game context outside provider");
  }
  return context;
}
