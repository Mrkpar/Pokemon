export function getPokemonStat(pokemon, statName) {
  const pokemonStat = pokemon.stats.find((stat) => stat.stat.name === statName);

  return pokemonStat?.base_stat ?? 0;
}

export function createOwnedPokemon(pokemon) {
  const maximumHP = pokemon.maxHP ?? getPokemonStat(pokemon, "hp");

  return {
  ...pokemon,

  level: pokemon.level ?? 1,

  exp: pokemon.exp ?? 0,

  expToNextLevel: pokemon.expToNextLevel ?? 100,

  maxHP: maximumHP,

  currentHP: pokemon.currentHP ?? maximumHP,

  attackStat: pokemon.attackStat ?? getPokemonStat(pokemon,"attack"),

  defenseStat: pokemon.defenseStat ?? getPokemonStat(pokemon,"defense"),

  speedStat: pokemon.speedStat ?? getPokemonStat(pokemon,"speed"),
};
}

function createLevelStat(baseStat, level, startingValue, levelIncrease, maximumVariation) {
  const normalizedBaseStat = Math.min(baseStat, 255) / 255;
  const pokemonVariation = Math.round(normalizedBaseStat * maximumVariation);

  return startingValue + level * levelIncrease + pokemonVariation;
}

export function createPlayerBattlePokemon(pokemon) {
  const maximumHP = pokemon.maxHP ?? getPokemonStat(pokemon, "hp");

  return {
    id: pokemon.id,
    name: pokemon.name,
    image:
      pokemon.sprites.other?.["official-artwork"]?.front_default ??
      pokemon.sprites.front_default,
    hp: pokemon.currentHP ?? maximumHP,
    maxHP: maximumHP,
    
attack:
  pokemon.name === "pikachu"
    ? 500
    : pokemon.attackStat ?? getPokemonStat(pokemon, "attack"),

defense: pokemon.defenseStat ?? getPokemonStat(pokemon, "defense"),

speed: pokemon.speedStat ?? getPokemonStat(pokemon, "speed"),
    type: pokemon.types[0].type.name,
    level: pokemon.level ?? 1,
    exp: pokemon.exp ?? 0,
    expToNextLevel: pokemon.expToNextLevel ?? 100,
  };
}

export function createWildBattlePokemon(pokemon, difficulty) {
  const level = difficulty?.level ?? 1;
  const baseHP = getPokemonStat(pokemon, "hp");
  const baseAttack = getPokemonStat(pokemon, "attack");
  const baseDefense = getPokemonStat(pokemon, "defense");

  return {
    id: pokemon.id,
    name: pokemon.name,
    image:
      pokemon.sprites.other?.["official-artwork"]?.front_default ??
      pokemon.sprites.front_default,
    level,
    hp: createLevelStat(baseHP, level, 30, 8, 6),
    attack: createLevelStat(baseAttack, level, 15, 5, 4),
    defense: createLevelStat(baseDefense, level, 12, 4, 3),
    speed: createLevelStat(
  getPokemonStat(pokemon, "speed"),
  level,
  10,
  3,
  4
),
    type: pokemon.types[0].type.name,
    base_experience: pokemon.base_experience,
  };
}
