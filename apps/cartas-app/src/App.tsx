import { useGameContext } from "./context/game/GameContext";
import { Window } from "./layout/Window";
import { Game } from "./pages/Game";
import { MainMenu } from "./pages/MainMenu";
export function App() {
  const { game } = useGameContext();
  return <Window>{game == "" ? <MainMenu /> : <Game />}</Window>;
}
