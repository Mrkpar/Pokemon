export function calculateDamage(attacker, defender) {

  const B = attacker.attack;
  const D = defender.defense;

  const Z =
    Math.floor(Math.random() * (255 - 217 + 1)) + 217;


  const damage =
    ((((2 / 5 + 2) * B * 60 / D) / 50) + 2)
    * Z / 255;


  return Math.floor(damage);
}

export function attackPokemon(attacker, defender, defenderHP) {

  const damage = calculateDamage(
    attacker,
    defender
  );


  return {
    newHP: Math.max(0, defenderHP - damage),
    damage
  };
}


export function isDefeated(hp) {
  return hp <= 0;
}