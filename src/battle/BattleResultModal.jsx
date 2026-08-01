import React from "react";
import "../styles/BattleResultModal.css";

function BattleResultModal({
  result,
  isFinalVictory,
  playerPokemon,
  wildPokemon,
  message,
  onClose,
}) {
  const isVictory = result === "victory";

  let resultType = "defeat";
  let label = "Battle Result";
  let title = "Defeat";
  let subtitle = `${playerPokemon.name} has fainted.`;
  let symbol = "×";
  let buttonText = "Return to World Map";

  if (isVictory) {
    resultType = "victory";
    title = "Victory!";
    subtitle = `${playerPokemon.name} defeated ${wildPokemon.name}!`;
    symbol = "★";
    buttonText = "Continue Journey";
  }

  if (isVictory && isFinalVictory) {
    resultType = "champion";
    label = "Final Battle Complete";
    title = "Pokémon League Champion!";
    subtitle = "You conquered every location and completed your journey!";
    symbol = "♛";
    buttonText = "Return as Champion";
  }

  const displayedPokemon = isVictory ? playerPokemon : wildPokemon;

  return (
    <div
      className="battle-result-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="battle-result-title"
    >
      <div className={`battle-result-modal battle-result-modal--${resultType}`}>
        <div className="battle-result-decoration">
          <span />

          <strong>{symbol}</strong>

          <span />
        </div>

        <p className="battle-result-label">{label}</p>

        <h2 id="battle-result-title">{title}</h2>

        <p className="battle-result-subtitle">{subtitle}</p>

        <div className="battle-result-pokemon">
          <div className="battle-result-glow" />

          <img src={displayedPokemon.image} alt={displayedPokemon.name} />
        </div>

        <div className="battle-result-message">{message}</div>

        {isVictory && isFinalVictory && (
          <div className="champion-badges">
            <span>20 locations completed</span>
            <span>Pokémon League defeated</span>
            <span>Journey complete</span>
          </div>
        )}

        <button
          type="button"
          className="battle-result-button"
          onClick={onClose}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default BattleResultModal;
