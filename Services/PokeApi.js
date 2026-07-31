async function fetchData(url, errorMessage) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

function getRandomItem(items) {
  if (!items || items.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * items.length);

  return items[randomIndex];
}

export async function findRandomPokemonAtLocation(locationUrl) {
  const locationData = await fetchData(
    locationUrl,
    "Nem sikerült betölteni a helyszínt"
  );

  const randomArea = getRandomItem(locationData.areas);

  if (!randomArea) {
    return null;
  }

  const areaData = await fetchData(
    randomArea.url,
    "Nem sikerült betölteni a területet"
  );

  const randomEncounter = getRandomItem(areaData.pokemon_encounters);

  if (!randomEncounter) {
    return null;
  }

  const pokemonData = await fetchData(
    randomEncounter.pokemon.url,
    "Nem sikerült betölteni a Pokémont"
  );

  return pokemonData;
}

export async function fetchPokemonTeam(pokemonUrls) {
  const requests = pokemonUrls.map((url) =>
    fetchData(url, "Failed to load Pokémon"),
  );

  const pokemonTeam = await Promise.all(requests);

  return pokemonTeam;
}