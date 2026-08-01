export const LOCATION_PROGRESSION = [
  "canalave-city",
  "pastoria-city",
  "sunyshore-city",
  "eterna-city",
  "oreburgh-gate",
  "valley-windworks",
  "great-marsh",
  "solaceon-ruins",
  "oreburgh-mine",
  "eterna-forest",
  "wayward-cave",
  "spring-path",
  "ravaged-path",
  "stark-mountain",
  "turnback-cave",
  "fuego-ironworks",
  "mt-coronet",
  "sinnoh-victory-road",
  "snowpoint-temple",
  "sinnoh-pokemon-league",
];

export const LOCATION_DIFFICULTY = Object.fromEntries(
  LOCATION_PROGRESSION.map((locationName, index) => {
    const level = index + 1;

    return [
      locationName,
      {
        level,
        statMultiplier: Number((0.75 + level * 0.05).toFixed(2)),
        expectedHP: `${30 + level * 8}–${36 + level * 8}`,
        expectedAttack: `${15 + level * 5}–${19 + level * 5}`,
      },
    ];
  }),
);

export function isLocationUnlocked(locationName, defeatedLocations) {
  const locationIndex = LOCATION_PROGRESSION.indexOf(locationName);

  if (locationIndex === -1) {
    return false;
  }

  if (locationIndex === 0) {
    return true;
  }

  const previousLocations = LOCATION_PROGRESSION.slice(0, locationIndex);

  return previousLocations.every((name) => defeatedLocations.includes(name));
}
