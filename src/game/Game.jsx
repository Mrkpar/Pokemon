import { useState } from "react";

import { GAME_STATES } from "../../game/gameStates";
import { playerPokemon } from "../../game/playerData";

import Battle from "../battle/Battle";
import Victory from "../battle/Victory";

function Game({ enemyPokemon }) {
  const [gameState, setGameState] = useState(GAME_STATES.BATTLE);

  const [enemy, setEnemy] = useState(enemyPokemon);

  const [player, setPlayer] = useState(playerPokemon);

  return (
    <>
      {gameState === GAME_STATES.BATTLE && (
        <Battle
          player={player}
          enemy={enemy}
          setPlayer={setPlayer}
          setEnemy={setEnemy}
          setGameState={setGameState}
        />
      )}

      {gameState === GAME_STATES.VICTORY && <Victory enemy={enemy} />}
    </>
  );
}

export default Game;
