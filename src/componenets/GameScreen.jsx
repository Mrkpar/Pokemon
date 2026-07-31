import Battle from "./game/Battle.jsx";
import PokemonCenter from "./PokemonCenter.jsx";
import PokemonSelection from "./PokemonSelection.jsx";
import WorldMap from "./WorldMap.jsx";

function GameScreen({
  locations,
  defeatedLocations,
  emptyLocations,
  selectedLocation,
  noEncounter,
  encounteredPokemon,
  selectedPlayerPokemon,
  isPokemonCenterOpen,
  pokemonTeam,
  gameMessage,
  playerBattlePokemon,
  wildBattlePokemon,
  inventory,
  setInventory,
  onLocationClick,
  onResetGame,
  onOpenPokemonCenter,
  onSaveGame,
  onHealPokemon,
  onBackFromPokemonCenter,
  onBackToLocations,
  onPokemonSelect,
  onCatchPokemon,
  onVictory,
  onPlayerHPChange,
  onGainExp,
}) {
  return (
    <main className={selectedLocation ? "encounter-page" : undefined}>
      {!isPokemonCenterOpen && <h1>Pokémon Encounter</h1>}

      {!selectedLocation && !isPokemonCenterOpen && (
        <WorldMap
          locations={locations}
          defeatedLocations={defeatedLocations}
          emptyLocations={emptyLocations}
          pokemonTeam={pokemonTeam}
          gameMessage={gameMessage}
          handleLocationClick={onLocationClick}
          onResetGame={onResetGame}
          onOpenPokemonCenter={onOpenPokemonCenter}
          onSaveGame={onSaveGame}
        />
      )}

      {isPokemonCenterOpen && (
        <PokemonCenter
          pokemonTeam={pokemonTeam}
          onHealPokemon={onHealPokemon}
          onBackToMap={onBackFromPokemonCenter}
        />
      )}

      {selectedLocation && !isPokemonCenterOpen && (
        <p className="encounter-location">
          Selected location: {selectedLocation.name}
        </p>
      )}

      {noEncounter && (
        <div className="no-encounter-card">
          <p>This location doesn't seem to have any Pokémon.</p>
          <p>The location was explored. The next location is now unlocked!</p>
          <button type="button" onClick={onBackToLocations}>
            Back to locations
          </button>
        </div>
      )}

      {encounteredPokemon && !selectedPlayerPokemon && (
        <PokemonSelection
          pokemonTeam={pokemonTeam}
          handlePokemonSelect={onPokemonSelect}
          onBack={onBackToLocations}
        />
      )}

      {wildBattlePokemon && selectedPlayerPokemon && (
        <Battle
          playerPokemon={playerBattlePokemon}
          wildPokemon={wildBattlePokemon}
          isFinalBattle={selectedLocation?.name === "sinnoh-pokemon-league"}
          onCatch={onCatchPokemon}
          onVictory={onVictory}
          onBattleEnd={onBackToLocations}
          onPlayerHPChange={onPlayerHPChange}
          onGainExp={onGainExp}
          inventory={inventory}
          setInventory={setInventory}
        />
      )}
    </main>
  );
}

export default GameScreen;
