import React, { useState } from "react";
import PokemonCard from "./PokemonCard.jsx";
import "./styles/PokemonCenter.css";

function getMaximumHP(pokemon) {
  if (pokemon.maxHP) {
    return pokemon.maxHP;
  }

  const hpStat = pokemon.stats.find((stat) => stat.stat.name === "hp");

  return hpStat?.base_stat ?? 0;
}

function getPrimaryPokemonType(pokemon) {
  if (Array.isArray(pokemon.types)) {
    return pokemon.types[0]?.type?.name ?? "normal";
  }

  return pokemon.type?.split(",")[0]?.trim().toLowerCase() ?? "normal";
}

function PokemonCenter({ pokemonTeam, onHealPokemon, onBackToMap }) {
  const [isComputerOpen, setIsComputerOpen] = useState(false);

  const [message, setMessage] = useState("Welcome to the Pokémon Center!");

  function handleHeal() {
    onHealPokemon();

    setMessage("Your Pokémon have been fully healed!");
  }

  return (
    <section className="pokemon-center">
      <div className="pokemon-center-building">
        <header className="pokemon-center-header">
          <span className="pokemon-center-symbol">✚</span>

          <div>
            <p>Welcome, Trainer!</p>
            <h1>Pokémon Center</h1>
          </div>
        </header>

        <p className="pokemon-center-message">{message}</p>

        <div className="pokemon-center-actions">
          <button type="button" onClick={handleHeal}>
            ❤️ Heal Pokémon
          </button>

          <button
            type="button"
            onClick={() => setIsComputerOpen((currentValue) => !currentValue)}
          >
            💻 {isComputerOpen ? "Close Computer" : "Open Computer"}
          </button>

          <button type="button" onClick={onBackToMap}>
            🗺️ Back to Map
          </button>
        </div>

        {isComputerOpen && (
          <div className="pokemon-computer">
            <div className="computer-screen-header">
              <span>●</span>
              <h2>Trainer Pokémon Storage</h2>
              <span>●</span>
            </div>

            {pokemonTeam.length === 0 ? (
              <p>You don't have any Pokémon yet.</p>
            ) : (
              <div className="pokemon-storage-grid">
                {pokemonTeam.map((pokemon) => {
                  const maximumHP = getMaximumHP(pokemon);

                  const currentHP = pokemon.currentHP ?? maximumHP;

                  const primaryType = getPrimaryPokemonType(pokemon);

                  return (
                    <div
                      key={pokemon.id}
                      className={`stored-pokemon stored-pokemon--${primaryType}`}
                      data-primary-type={primaryType}
                    >
                      <PokemonCard pokemon={pokemon} />

                      <p className="stored-pokemon-hp">
                        HP: {currentHP}/{maximumHP}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default PokemonCenter;
