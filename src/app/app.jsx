import React, { useEffect, useState } from "react";
import HomePage from "../components/HomePage.jsx";
import GameScreen from "../game/GameScreen.jsx";
import {
  fetchPokemonTeam,
  findRandomPokemonAtLocation,
} from "../../Services/PokeApi.js";
import { STARTING_POKEMON_URLS } from "../data/staringPokemon.js";
import { LOCATION_DIFFICULTY } from "../data/locationProgression.js";
import {
  createOwnedPokemon,
  createPlayerBattlePokemon,
  createWildBattlePokemon,
  getPokemonStat,
} from "../components/utils/pokemon.js";
import "../styles/Encounter.css";
import { exportSaveFile, importSaveFile } from "../services/saveGame.js";

function getSavedLocations(storageKey) {
  try {
    const savedLocations = localStorage.getItem(storageKey);

    return savedLocations ? JSON.parse(savedLocations) : [];
  } catch (error) {
    console.error(`Failed to load ${storageKey}:`, error);

    return [];
  }
}

function App() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedLocation, setSelectedLocation] = useState(null);

  const [noEncounter, setNoEncounter] = useState(false);

  const [encounteredPokemon, setEncounteredPokemon] = useState(null);

  const [starterPokemon, setStarterPokemon] = useState([]);

  const [pokemonTeam, setPokemonTeam] = useState([]);

  const [isGameStarted, setIsGameStarted] = useState(false);

  const [selectedPlayerPokemon, setSelectedPlayerPokemon] = useState(null);

  const [isPokemonCenterOpen, setIsPokemonCenterOpen] = useState(false);

  const [defeatedLocations, setDefeatedLocations] = useState(() =>
    getSavedLocations("defeatedLocations"),
  );

  const [emptyLocations, setEmptyLocations] = useState(() =>
    getSavedLocations("emptyLocations"),
  );
  const [gameMessage, setGameMessage] = useState("");
  const [inventory, setInventory] = useState({
    pokeball: 5,
  });

  function handleSaveGame() {
    const saveData = {
      pokemonTeam,
      defeatedLocations,
      emptyLocations,
      inventory,
    };
    exportSaveFile(saveData);
    setGameMessage("Game saved successfully!");
  }

  async function handleLoadGame(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    try {
      const saveData = await importSaveFile(file);

      setPokemonTeam(saveData.pokemonTeam ?? []);

      setDefeatedLocations(saveData.defeatedLocations ?? []);

      setEmptyLocations(saveData.emptyLocations ?? []);

      setInventory(saveData.inventory ?? { pokeball: 5 });

      setGameMessage("Game loaded successfully!");
      setIsGameStarted(true);
      console.log("LOAD MESSAGE SET");
    } catch (error) {
      console.error("Failed to load save:", error);

      alert("Could not load save file");
    }
  }
  function handleStartSelect(pokemon) {
    setPokemonTeam([pokemon]);
    setIsGameStarted(true);
  }

  function handlePokemonSelect(pokemon) {
    const currentHP = pokemon.currentHP ?? getPokemonStat(pokemon, "hp");

    if (currentHP <= 0) {
      window.alert(
        `${pokemon.name} has fainted. Heal it at the Pokémon Center!`,
      );

      return;
    }

    setSelectedPlayerPokemon(pokemon);
  }

  function handleBackToLocations() {
    setSelectedLocation(null);
    setSelectedPlayerPokemon(null);
    setEncounteredPokemon(null);
    setNoEncounter(false);
    setIsPokemonCenterOpen(false);
  }

  function handleOpenPokemonCenter() {
    setSelectedLocation(null);
    setSelectedPlayerPokemon(null);
    setEncounteredPokemon(null);
    setNoEncounter(false);
    setIsPokemonCenterOpen(true);
  }

  function handleBackFromPokemonCenter() {
    setIsPokemonCenterOpen(false);
  }

  function handleHealPokemon() {
    setPokemonTeam((currentTeam) =>
      currentTeam.map((pokemon) => {
        const maximumHP = pokemon.maxHP ?? getPokemonStat(pokemon, "hp");

        return {
          ...pokemon,
          maxHP: maximumHP,
          currentHP: maximumHP,
        };
      }),
    );
  }

  function handlePlayerHPChange(pokemonId, newHP) {
    setPokemonTeam((currentTeam) =>
      currentTeam.map((pokemon) =>
        pokemon.id === pokemonId
          ? {
              ...pokemon,
              currentHP: newHP,
            }
          : pokemon,
      ),
    );
  }

  function handleGainExp(pokemonId, gainedExp) {
    setPokemonTeam((team) =>
      team.map((pokemon) => {
        if (pokemon.id !== pokemonId) {
          return pokemon;
        }

        let exp = pokemon.exp + gainedExp;
        let level = pokemon.level;
        let expToNextLevel = pokemon.expToNextLevel;

        let maxHP = pokemon.maxHP ?? getPokemonStat(pokemon, "hp");

        let attack = pokemon.attackStat ?? getPokemonStat(pokemon, "attack");

        let defense = pokemon.defenseStat ?? getPokemonStat(pokemon, "defense");

        let speed = pokemon.speedStat ?? getPokemonStat(pokemon, "speed");

        let leveledUp = false;

        while (exp >= expToNextLevel) {
          exp -= expToNextLevel;
          level++;

          leveledUp = true;

          expToNextLevel += 100;

          maxHP += 10;
          attack += 3;
          defense += 3;
          speed += 2;
        }

        const updatedPokemon = {
          ...pokemon,
          level,
          exp,
          expToNextLevel,
          maxHP,

          attackStat: attack,
          defenseStat: defense,
          speedStat: speed,

          // full heal on level up
          currentHP: leveledUp ? maxHP : pokemon.currentHP,

          stats: pokemon.stats.map((stat) => {
            if (stat.stat.name === "hp") {
              return {
                ...stat,
                base_stat: maxHP,
              };
            }

            if (stat.stat.name === "attack") {
              return {
                ...stat,
                base_stat: attack,
              };
            }

            if (stat.stat.name === "defense") {
              return {
                ...stat,
                base_stat: defense,
              };
            }

            if (stat.stat.name === "speed") {
              return {
                ...stat,
                base_stat: speed,
              };
            }

            return stat;
          }),
        };

        // IMPORTANT PART
        setSelectedPlayerPokemon(updatedPokemon);

        return updatedPokemon;
      }),
    );
  }

  function handleVictory() {
    if (!selectedLocation) {
      return;
    }

    setDefeatedLocations((currentLocations) => {
      if (currentLocations.includes(selectedLocation.name)) {
        return currentLocations;
      }

      return [...currentLocations, selectedLocation.name];
    });
  }

  function markLocationAsEmpty(locationName) {
    setEmptyLocations((currentLocations) => {
      if (currentLocations.includes(locationName)) {
        return currentLocations;
      }

      return [...currentLocations, locationName];
    });
  }

  function handleCatchPokemon() {
    if (!encounteredPokemon) {
      return;
    }

    setPokemonTeam((currentTeam) => {
      const alreadyOwned = currentTeam.some(
        (pokemon) => pokemon.id === encounteredPokemon.id,
      );

      if (alreadyOwned) {
        return currentTeam;
      }

      return [...currentTeam, createOwnedPokemon(encounteredPokemon)];
    });
  }

  function handleResetGame() {
    const resetConfirmed = window.confirm(
      "Are you sure you want to restart the entire game?",
    );

    if (!resetConfirmed) {
      return;
    }

    localStorage.removeItem("defeatedLocations");

    localStorage.removeItem("emptyLocations");

    setDefeatedLocations([]);
    setEmptyLocations([]);
    setSelectedLocation(null);
    setSelectedPlayerPokemon(null);
    setEncounteredPokemon(null);
    setNoEncounter(false);
    setError(null);
    setIsPokemonCenterOpen(false);
    setPokemonTeam([]);
    setIsGameStarted(false);
  }
  async function handleLocationClick(location) {
    setNoEncounter(false);
    setSelectedLocation(location);
    setSelectedPlayerPokemon(null);
    setEncounteredPokemon(null);
    setError(null);
    setLoading(true);

    try {
      const pokemon = await findRandomPokemonAtLocation(location.url);

      if (!pokemon) {
        markLocationAsEmpty(location.name);
        setNoEncounter(true);
        return;
      }

      setEncounteredPokemon(pokemon);
    } catch (error) {
      console.error("Failed to find a Pokémon:", error);

      setError(error.message || "Failed to load the location.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function getPokeLocations() {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/location?limit=20",
        );

        if (!response.ok) {
          throw new Error("Nem sikerült a helyszíneket betölteni");
        }

        const data = await response.json();

        setLocations(data.results);

        const team = await fetchPokemonTeam(STARTING_POKEMON_URLS);

        setStarterPokemon(team.map(createOwnedPokemon));
      } catch (error) {
        console.error("Error fetching locations:", error);

        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getPokeLocations();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "defeatedLocations",
      JSON.stringify(defeatedLocations),
    );
  }, [defeatedLocations]);
  useEffect(() => {
    if (!gameMessage) {
      return;
    }

    const messageTimer = window.setTimeout(() => {
      setGameMessage("");
    }, 3000);

    return () => {
      window.clearTimeout(messageTimer);
    };
  }, [gameMessage]);

  useEffect(() => {
    localStorage.setItem("emptyLocations", JSON.stringify(emptyLocations));
  }, [emptyLocations]);

  if (loading) {
    return <p>Loading locations...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  if (!isGameStarted) {
    return (
      <HomePage
        pokemonChoices={starterPokemon}
        onStartGame={handleStartSelect}
        onLoadGame={handleLoadGame}
      />
    );
  }

  const difficulty = selectedLocation
    ? LOCATION_DIFFICULTY[selectedLocation.name]
    : null;

  const wildBattlePokemon = encounteredPokemon
    ? createWildBattlePokemon(encounteredPokemon, difficulty)
    : null;

  return (
    <GameScreen
      locations={locations}
      defeatedLocations={defeatedLocations}
      emptyLocations={emptyLocations}
      selectedLocation={selectedLocation}
      noEncounter={noEncounter}
      encounteredPokemon={encounteredPokemon}
      selectedPlayerPokemon={selectedPlayerPokemon}
      isPokemonCenterOpen={isPokemonCenterOpen}
      pokemonTeam={pokemonTeam}
      gameMessage={gameMessage}
      inventory={inventory}
      setInventory={setInventory}
      playerBattlePokemon={
        selectedPlayerPokemon
          ? createPlayerBattlePokemon(selectedPlayerPokemon)
          : null
      }
      wildBattlePokemon={wildBattlePokemon}
      onLocationClick={handleLocationClick}
      onResetGame={handleResetGame}
      onOpenPokemonCenter={handleOpenPokemonCenter}
      onSaveGame={handleSaveGame}
      onLoadGame={handleLoadGame}
      onHealPokemon={handleHealPokemon}
      onBackFromPokemonCenter={handleBackFromPokemonCenter}
      onBackToLocations={handleBackToLocations}
      onPokemonSelect={handlePokemonSelect}
      onCatchPokemon={handleCatchPokemon}
      onVictory={handleVictory}
      onPlayerHPChange={handlePlayerHPChange}
      onGainExp={handleGainExp}
    />
  );
}

export default App;
