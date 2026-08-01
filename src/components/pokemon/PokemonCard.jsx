import React from "react";

export default function PokemonCard({ pokemon, onSelect }) {
  const image =
    pokemon.image ??
    pokemon.sprites?.other?.["official-artwork"]?.front_default ??
    pokemon.sprites?.front_default;
  const types = pokemon.types
    ? pokemon.types.map(({ type }) => type.name).join(", ")
    : pokemon.type;

  const attack = pokemon.stats.find(
    (item) => item.stat.name === "attack",
  )?.base_stat;

  const defense = pokemon.stats.find(
    (item) => item.stat.name === "defense",
  )?.base_stat;

  const hp = pokemon.stats.find((item) => item.stat.name === "hp")?.base_stat;

  return (
    <article className="pokemon-card" onClick={() => onSelect?.(pokemon)}>
      <h2>{pokemon.name}</h2>
      {image && <img src={image} alt={pokemon.name} />}
      <p>Type: {types}</p>
      <p>Attack: {attack}</p>
      <p>Defense: {defense}</p>
      <p>Lv. {pokemon.level}</p>
      <p>
        HP: {pokemon.currentHP} / {pokemon.maxHP}
      </p>
      <p>
        EXP: {pokemon.exp}/ {pokemon.expToNextLevel}
      </p>
    </article>
  );
}
