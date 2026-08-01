import React, { useState } from "react";
import "../styles/HomePage.css";

const GAME_ERAS = [
  "Red / Green",
  "Gold / Silver",
  "Ruby / Sapphire",
  "Diamond / Pearl",
  "Black / White",
  "X / Y",
  "Sun / Moon",
  "Sword / Shield",
  "Scarlet / Violet",
];

function formatPokemonName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function getPokemonStat(pokemon, statName) {
  return pokemon.stats.find((item) => item.stat.name === statName)?.base_stat;
}

function HomePage({ pokemonChoices, onStartGame, onLoadGame }) {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  const yearsActive = new Date().getFullYear() - 1996;

  if (pokemonChoices.length === 0) {
    return (
      <main className="home-page">
        <div className="home-page-loading">
          <span className="loading-light" />
          Accessing Pokémon archive...
        </div>
      </main>
    );
  }

  return (
    <main className="home-page">
      <div className="home-page-layout">
        <aside className="pokemon-archive">
          <div className="archive-status">
            <span className="archive-status-light" />
            Trainer Archive Online
          </div>

          <p className="archive-code">FILE NO. 1996-KANTO-001</p>

          <h2>The Origin Files</h2>

          <p className="archive-introduction">
            Before the arenas, legends and world championships, there was a
            simple dream: explore the wilderness, discover strange creatures and
            share the adventure with friends.
          </p>

          <div className="archive-facts">
            <article>
              <span>First transmission</span>
              <strong>27 February 1996</strong>
              <small>Japan</small>
            </article>

            <article>
              <span>Original system</span>
              <strong>Game Boy</strong>
              <small>Pocket Monsters</small>
            </article>

            <article>
              <span>Creator</span>
              <strong>Satoshi Tajiri</strong>
              <small>Game Freak</small>
            </article>

            <article>
              <span>Archive age</span>
              <strong>{yearsActive} years</strong>
              <small>And still evolving</small>
            </article>
          </div>

          <div className="archive-story-grid">
            <article className="archive-story">
              <span className="archive-year">1996</span>

              <h3>The games came first</h3>

              <p>
                Pokémon began with Red and Green on the Game Boy. Link cables
                turned collecting into something social: trainers could trade
                creatures and test their teams against friends.
              </p>
            </article>

            <article className="archive-story">
              <span className="archive-year">1997</span>

              <h3>Then the world reached television</h3>

              <p>
                The TV anime launched in Japan one year later, transforming the
                game world into a weekly journey and introducing a new audience
                to Pokémon adventures.
              </p>
            </article>
          </div>

          <div className="archive-core">
            <p>Four ideas at the heart of Pokémon</p>

            <div>
              <span>Collect</span>
              <span>Raise</span>
              <span>Trade</span>
              <span>Battle</span>
            </div>
          </div>

          <div className="game-era-list">
            {GAME_ERAS.map((gameEra) => (
              <span key={gameEra}>{gameEra}</span>
            ))}
          </div>

          <blockquote>
            Every legendary journey begins with one choice.
          </blockquote>
        </aside>

        <section className="starter-terminal">
          <header className="starter-terminal-header">
            <div className="terminal-topline">
              <span>New Save File</span>
              <span>Trainer ID: 0001</span>
            </div>

            <p className="terminal-label">Sinnoh Field Protocol</p>

            <h1>Choose Your Pokémon</h1>

            <p>
              Select the partner who will stand beside you when the wilds begin
              to fight back.
            </p>
          </header>

          <div className="starter-pokemon-grid">
            {pokemonChoices.map((pokemon) => {
              const isSelected = selectedPokemon?.id === pokemon.id;

              const image =
                pokemon.sprites.other?.["official-artwork"]?.front_default ??
                pokemon.sprites.front_default;

              return (
                <button
                  key={pokemon.id}
                  type="button"
                  className={`starter-pokemon-card ${
                    isSelected ? "starter-pokemon-card--selected" : ""
                  }`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPokemon(pokemon)}
                >
                  <span className="starter-card-corner starter-card-corner--top" />
                  <span className="starter-card-corner starter-card-corner--bottom" />

                  <span className="starter-pokemon-number">
                    #{String(pokemon.id).padStart(3, "0")}
                  </span>

                  <div className="starter-image-frame">
                    <span className="scanner-line" />

                    <img src={image} alt={pokemon.name} />
                  </div>

                  <strong>{formatPokemonName(pokemon.name)}</strong>

                  <span className="starter-pokemon-type">
                    {pokemon.types.map(({ type }) => type.name).join(" / ")}
                  </span>

                  <div className="starter-pokemon-stats">
                    <span>
                      <small>HP</small>
                      {getPokemonStat(pokemon, "hp")}
                    </span>

                    <span>
                      <small>ATK</small>
                      {getPokemonStat(pokemon, "attack")}
                    </span>

                    <span>
                      <small>DEF</small>
                      {getPokemonStat(pokemon, "defense")}
                    </span>
                  </div>

                  {isSelected && (
                    <span className="starter-selected-label">
                      Partner locked
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="start-sequence">
            <div className="selected-partner-status">
              <span>Active partner</span>

              <strong>
                {selectedPokemon
                  ? formatPokemonName(selectedPokemon.name)
                  : "Awaiting selection"}
              </strong>
            </div>

            <button
              type="button"
              className="start-adventure-button"
              disabled={!selectedPokemon}
              onClick={() => onStartGame(selectedPokemon)}
            >
              <span>Start Adventure</span>
              <small>Enter the world map →</small>
            </button>
            <label className="home-load-game-button">
              <span>📁 Load Saved Game</span>

              <input
                type="file"
                accept=".json,application/json"
                onChange={onLoadGame}
                hidden
              />
            </label>
          </div>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
