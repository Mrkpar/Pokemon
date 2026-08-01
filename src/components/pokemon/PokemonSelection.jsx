import PokemonCard from "./PokemonCard";
import React from "react";

function PokemonSelection({ pokemonTeam, handlePokemonSelect, onBack }) {
  return (
    <section className="pokemon-selection">
      <h2>Choose your Pokémon</h2>

      <div className="pokemon-selection-grid">
        {pokemonTeam.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onSelect={handlePokemonSelect}
          />
        ))}
      </div>

      <button
        type="button"
        className="battle-action battle-action--return"
        onClick={onBack}
      >
        Back to Map
      </button>
    </section>
  );
}

export default PokemonSelection;
