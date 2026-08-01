import React, { useState } from "react";
import LocationCard from "./LocationCard.jsx";
import { MAP_POSITIONS } from "../../data/mapPositions.js";
import {
  LOCATION_DIFFICULTY,
  isLocationUnlocked,
} from "../../data/locationProgression.js";
import "../../styles/WorldMap.css";

function WorldMap({
  locations,
  handleLocationClick,
  defeatedLocations,
  emptyLocations,
  pokemonTeam,
  onResetGame,
  onOpenPokemonCenter,
  onSaveGame,
  gameMessage,
}) {
  const [isPokemonCollectionOpen, setIsPokemonCollectionOpen] = useState(false);

  const completedLocations = [
    ...new Set([...defeatedLocations, ...emptyLocations]),
  ];

  return (
    <section className="world-map-section">
      <h2>World Map</h2>

      <div className="world-map-message-panel">
        <p>Choose a location to begin your journey</p>

        {gameMessage && (
          <div className="world-map-notification" role="status">
            ✓ {gameMessage}
          </div>
        )}
      </div>

      <div className="world-map">
        {locations.map((location) => {
          const position = MAP_POSITIONS[location.name];

          const difficulty = LOCATION_DIFFICULTY[location.name];

          if (!position || !difficulty) {
            return null;
          }

          const isDefeated = defeatedLocations.includes(location.name);

          const hasNoPokemon = emptyLocations.includes(location.name);

          const isUnlocked = isLocationUnlocked(
            location.name,
            completedLocations,
          );

          const tooltipPosition = position.top < 35 ? "below" : "above";

          return (
            <div
              key={location.name}
              className="world-map-location"
              style={{
                top: `${position.top}%`,
                left: `${position.left}%`,
              }}
            >
              <LocationCard
                location={location}
                difficulty={difficulty}
                isUnlocked={isUnlocked}
                isDefeated={isDefeated}
                hasNoPokemon={hasNoPokemon}
                tooltipPosition={tooltipPosition}
                handleLocationClick={handleLocationClick}
              />
            </div>
          );
        })}

        <div
          className="world-map-location pokemon-center-location"
          style={{
            top: "88%",
            left: "45.7%",
          }}
        >
          <div className="pokemon-center-map-marker">
            <button
              type="button"
              className="pokemon-center-map-button"
              onClick={onOpenPokemonCenter}
            >
              ✚ Pokémon Center
            </button>

            <div className="pokemon-center-map-tooltip">
              <strong>Pokémon Center</strong>
              <span>Heal your Pokémon</span>
              <span>Access your Pokémon PC</span>
              <span>Always available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="game-save-controls">
        <button
          type="button"
          className="my-pokemon-button"
          onClick={() => setIsPokemonCollectionOpen(true)}
        >
          Pokedex
        </button>

        <button type="button" className="save-game-button" onClick={onSaveGame}>
          💾 Save Game
        </button>

        <button
          type="button"
          className="reset-game-button"
          onClick={onResetGame}
        >
          ↻ Reset Game
        </button>
      </div>

      {isPokemonCollectionOpen && (
        <div
          className="pokemon-collection-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Pokedex"
          onClick={() => setIsPokemonCollectionOpen(false)}
        >
          <div
            className="pokemon-collection-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pokemon-collection-header">
              <div>
                <span>Trainer collection</span>
                <h3>Pokedex </h3>
              </div>

              <button
                type="button"
                className="pokemon-collection-close"
                aria-label="Close Pokémon collection"
                onClick={() => setIsPokemonCollectionOpen(false)}
              >
                ×
              </button>
            </div>

            {pokemonTeam.length === 0 ? (
              <p className="pokemon-collection-empty">
                You haven't collected any Pokémon yet.
              </p>
            ) : (
              <div className="pokemon-collection-grid">
                {pokemonTeam.map((pokemon, index) => {
                  const image =
                    pokemon.image ??
                    pokemon.sprites?.other?.["official-artwork"]
                      ?.front_default ??
                    pokemon.sprites?.front_default;

                  const currentHP = pokemon.currentHP ?? pokemon.hp;
                  const maximumHP = pokemon.maxHP ?? pokemon.hp;

                  return (
                    <article
                      className="pokemon-collection-card"
                      key={`${pokemon.id}-${index}`}
                    >
                      {image && <img src={image} alt={pokemon.name} />}
                      <strong>{pokemon.name}</strong>
                      <span>Lv. {pokemon.level ?? 1}</span>
                      <small>
                        HP {currentHP}/{maximumHP}
                      </small>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default WorldMap;
