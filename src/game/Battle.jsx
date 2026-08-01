import React, { useState } from "react";
import { attackPokemon, isDefeated } from "../battle/logic/battleLogic.js";
import { GAME_STATES } from "../battle/gameStates.js";
import HealthBar from "../battle/HealthBar.jsx";
import { animateExpGain } from "../battle/logic/expGain.js";
import { handleRun } from "../battle/logic/run.js";
import BattleResultModal from "../battle/BattleResultModal.jsx";

function Battle({
  playerPokemon,
  wildPokemon,
  inventory,
  setInventory,
  isFinalBattle,
  onCatch,
  onVictory,
  onBattleEnd,
  onPlayerHPChange,
  onGainExp,
}) {
  const [playerHP, setPlayerHP] = useState(playerPokemon.hp);

  const [wildHP, setWildHP] = useState(wildPokemon.hp);
  const [displayExp, setDisplayExp] = useState(playerPokemon.exp);

  const [battleMessage, setBattleMessage] = useState(
    `A wild ${wildPokemon.name} appeared!`,
  );

  const [gameState, setGameState] = useState(GAME_STATES.BATTLE);
  const [battleMenu, setBattleMenu] = useState("main");

  function handleUsePokeball() {
    if (inventory.pokeball <= 0) {
      setBattleMessage("You don't have any Poké Balls!");
      return;
    }

    setInventory((items) => ({
      ...items,
      pokeball: items.pokeball - 1,
    }));

    handleCatch();
  }

  function handleWildAttack() {
    const enemyResult = attackPokemon(wildPokemon, playerPokemon, playerHP);

    setPlayerHP(enemyResult.newHP);

    onPlayerHPChange?.(playerPokemon.id, enemyResult.newHP);

    if (isDefeated(enemyResult.newHP)) {
      setGameState(GAME_STATES.DEFEAT);

      setBattleMessage(`${playerPokemon.name} fainted! You lost.`);

      return;
    }

    setBattleMessage(`${wildPokemon.name} dealt ${enemyResult.damage} damage!`);
  }

  function handleAttack() {
    const playerResult = attackPokemon(playerPokemon, wildPokemon, wildHP);

    setWildHP(playerResult.newHP);

    if (isDefeated(playerResult.newHP)) {
      const gainedExp = wildPokemon.base_experience;

      animateExpGain(playerPokemon.exp, gainedExp, setDisplayExp);
      setGameState(GAME_STATES.VICTORY);
      setBattleMessage(
        `${wildPokemon.name} fainted! ${playerPokemon.name} gained ${gainedExp} EXP!`,
      );

      setTimeout(() => {
        onGainExp(playerPokemon.id, gainedExp);
      }, 1500);

      onCatch?.();
      onVictory?.();

      return;
    }

    setBattleMessage(
      `${playerPokemon.name} dealt ${playerResult.damage} damage!`,
    );

    setTimeout(() => {
      handleWildAttack();
    }, 1200);
  }
  function handleCatch() {
    const healthRatio = wildHP / wildPokemon.hp;

    if (healthRatio >= 0.5) {
      setBattleMessage(`${wildPokemon.name} is too healthy to catch yet!`);

      return;
    }

    const catchChance = Math.min(0.85, 0.2 + (1 - healthRatio) * 0.7);

    if (Math.random() < catchChance) {
      setGameState(GAME_STATES.CAUGHT);

      setBattleMessage(
        `Gotcha! ${wildPokemon.name} was caught! The next location is unlocked!`,
      );

      onCatch?.();
      onVictory?.();

      return;
    }

    setBattleMessage(`${wildPokemon.name} broke free!`);

    handleWildAttack();
  }

  const canThrowPokeBall = wildHP / wildPokemon.hp < 0.5;
  const showResultModal =
    gameState === GAME_STATES.VICTORY || gameState === GAME_STATES.DEFEAT;
  return (
    <section className={`battle ${isFinalBattle ? "battle--final" : ""}`}>
      <div className="battle-frame">
        <div className="battle-scene">
          <span
            className={`battle-scene-label ${
              isFinalBattle ? "battle-scene-label--final" : ""
            }`}
          >
            {isFinalBattle ? "⚔ Final Boss · Level 20 ⚔" : "Live encounter"}
          </span>

          <div className="battle-status battle-status--wild">
            <div className="battle-status-heading">
              <h2>{wildPokemon.name}</h2>
              <span>Lv. {wildPokemon.level}</span>
            </div>

            <HealthBar currentHP={wildHP} maxHP={wildPokemon.hp} />

            <div className="battle-stat-row">
              <span>ATK {wildPokemon.attack}</span>
              <span>DEF {wildPokemon.defense}</span>
            </div>
          </div>

          <div className="battle-sprite-stage battle-sprite-stage--wild">
            <img src={wildPokemon.image} alt={wildPokemon.name} />
          </div>

          <div className="battle-sprite-stage battle-sprite-stage--player">
            <img src={playerPokemon.image} alt={playerPokemon.name} />
          </div>

          <div className="battle-status battle-status--player">
            <div className="battle-status-heading">
              <h2>{playerPokemon.name}</h2>
              <span>Lv. {playerPokemon.level}</span>
            </div>

            <HealthBar currentHP={playerHP} maxHP={playerPokemon.maxHP} />

            <div className="exp-information">
              <span>EXP</span>
              <div className="exp-bar">
                <div
                  className="exp-fill"
                  style={{
                    width: `${(displayExp / playerPokemon.expToNextLevel) * 100}%`,
                  }}
                />
              </div>
              <small>
                {displayExp} / {playerPokemon.expToNextLevel}
              </small>
            </div>

            <div className="battle-stat-row">
              <span>ATK {playerPokemon.attack}</span>
              <span>DEF {playerPokemon.defense}</span>
            </div>
          </div>
        </div>

        <div className="battle-console">
          <div className="battle-dialogue">
            <span>Battle log</span>
            <p>{battleMessage}</p>
          </div>

          <div className="battle-command-menu">
            {gameState === GAME_STATES.BATTLE && battleMenu === "main" && (
              <div className="battle-grid">
                <button
                  className={`battle-action battle-action--attack ${
                    isFinalBattle ? "battle-action--final-strike" : ""
                  }`}
                  type="button"
                  onClick={handleAttack}
                >
                  {isFinalBattle ? "⚔ Final Strike" : "Attack"}
                </button>

                <button
                  className="battle-action"
                  type="button"
                  onClick={() => setBattleMessage("Choose a Pokémon!")}
                >
                  Pokémon
                </button>

                <button
                  className="battle-action"
                  type="button"
                  onClick={() => setBattleMenu("bag")}
                >
                  Bag
                </button>

                <button
                  className="battle-action"
                  type="button"
                  onClick={() =>
                    handleRun({
                      playerPokemon,
                      wildPokemon,
                      setBattleMessage,
                      setGameState,
                      onBattleEnd,
                      handleWildAttack,
                      GAME_STATES,
                    })
                  }
                >
                  Run
                </button>
              </div>
            )}
            {gameState === GAME_STATES.BATTLE && battleMenu === "bag" && (
              <div className="battle-grid">
                <button
                  className="battle-action"
                  type="button"
                  onClick={handleUsePokeball}
                >
                  Poké Ball ({inventory.pokeball})
                </button>

                <button
                  className="battle-action"
                  type="button"
                  onClick={() => setBattleMenu("main")}
                >
                  Back
                </button>
              </div>
            )}

            {gameState !== GAME_STATES.BATTLE && !showResultModal && (
              <button
                className="battle-action battle-action--return"
                type="button"
                onClick={onBattleEnd}
              >
                Back to World Map
              </button>
            )}
          </div>
        </div>
      </div>
      {showResultModal && (
        <BattleResultModal
          result={gameState}
          isFinalVictory={gameState === GAME_STATES.VICTORY && isFinalBattle}
          playerPokemon={playerPokemon}
          wildPokemon={wildPokemon}
          message={battleMessage}
          onClose={onBattleEnd}
        />
      )}
    </section>
  );
}
export default Battle;
