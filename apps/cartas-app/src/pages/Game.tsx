import { useGameContext } from "../context/game/GameContext";
import { Board } from "../layout/Board";
import { Hand } from "../layout/Hand";

export function Game() {
  const { game } = useGameContext();
  return (
    <>
      <h1 className="w-full text-2xl text-center">{game}</h1>
      <Hand />
      <Board />
      <Hand />
    </>
  );
}
