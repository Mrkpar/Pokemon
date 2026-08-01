import React from "react";

function formatLocationName(locationName) {
  return locationName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function LocationCard({
  location,
  handleLocationClick,
  difficulty,
  isUnlocked,
  isDefeated,
  hasNoPokemon,
  tooltipPosition,
}) {
  const locationName = formatLocationName(location.name);
  const isFinalLocation = location.name === "sinnoh-pokemon-league";

  let statusText = "Locked";
  let statusClass = "locked";
  let marker = "🔒";

  if (isDefeated) {
    statusText = "Defeated";
    statusClass = "defeated";
    marker = "✓";
  } else if (hasNoPokemon) {
    statusText = "Explored – No Pokémon";
    statusClass = "empty";
    marker = "∅";
  } else if (isUnlocked) {
    statusText = "Available";
    statusClass = "available";
    marker = "";
  }

  return (
    <div
      className={`location-card ${
        isDefeated ? "location-card--defeated" : ""
      } ${hasNoPokemon ? "location-card--empty" : ""} ${
        !isUnlocked ? "location-card--locked" : ""
      } ${isFinalLocation ? "location-card--final" : ""}`}
      tabIndex="0"
    >
      <button
        type="button"
        disabled={!isUnlocked}
        onClick={() => handleLocationClick(location)}
      >
        {marker && `${marker} `}
        {locationName}
      </button>

      <div
        className={`location-tooltip location-tooltip--${tooltipPosition}`}
        role="tooltip"
      >
        <strong>{locationName}</strong>

        {hasNoPokemon ? (
          <span className="empty-location-message">
            No Pokémon encounters were found here.
          </span>
        ) : (
          <>
            <span>Level: {difficulty.level}</span>

            <span>Expected HP: {difficulty.expectedHP}</span>

            <span>Expected Attack: {difficulty.expectedAttack}</span>

            <span>Pokémon power: {difficulty.statMultiplier * 100}%</span>
          </>
        )}

        <span className={`location-status location-status--${statusClass}`}>
          {statusText}
        </span>
      </div>
    </div>
  );
}
