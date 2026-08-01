function Victory({ enemy }) {
  return (
    <div>
      <h1>You defeated {enemy.name}!</h1>

      <p>Your Pokémon gained EXP!</p>
    </div>
  );
}

export default Victory;
