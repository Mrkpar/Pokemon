export function handleRun({
  playerPokemon,
  wildPokemon,
  setBattleMessage,
  setGameState,
  onBattleEnd,
  handleWildAttack,
  GAME_STATES,
}) {
  const playerSpeed = playerPokemon.speed;
  const wildSpeed = wildPokemon.speed;

  const escapeChance = Math.min(
    0.95,
    playerSpeed / wildSpeed
  );

  const escaped = Math.random() < escapeChance;

  if (escaped) {
    setBattleMessage("Got away safely!");

    setGameState(GAME_STATES.RUN);

    setTimeout(() => {
      onBattleEnd();
    }, 1000);

    return;
  }

  setBattleMessage("Can't escape!");

  setTimeout(() => {
    handleWildAttack();
  }, 1000);
}