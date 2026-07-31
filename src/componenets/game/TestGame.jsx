import Game from "./Game";
import { testEnemyPokemon } from "../../game/testPokemon";

function TestGame() {
  return <Game enemyPokemon={testEnemyPokemon} />;
}

export default TestGame;
