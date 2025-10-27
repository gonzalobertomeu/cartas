import { Button } from "../components/Button";
import { useGameContext } from "../context/game/GameContext";

export function MainMenu() {
  const { newGame } = useGameContext();
  return (
    <div className="flex flex-col justify-center items-center h-full w-full">
      <Button
        onClick={() => {
          newGame("escoba");
        }}
      >
        New Game
      </Button>
    </div>
  );
}
