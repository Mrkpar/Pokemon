import "../styles/HealthBar.css";

function HealthBar({ currentHP, maxHP }) {
  const safeMaxHP = maxHP > 0 ? maxHP : 1;

  const healthPercentage = Math.max(
    0,
    Math.min(100, (currentHP / safeMaxHP) * 100),
  );

  function getHealthColorClass() {
    if (healthPercentage <= 20) {
      return "health-bar__fill--red";
    }

    if (healthPercentage <= 50) {
      return "health-bar__fill--yellow";
    }

    return "health-bar__fill--green";
  }

  return (
    <div className="health-bar">
      <div className="health-bar__information">
        <span>HP</span>

        <span>
          {currentHP}/{maxHP}
        </span>
      </div>

      <div
        className="health-bar__track"
        role="progressbar"
        aria-label="Pokémon health"
        aria-valuemin="0"
        aria-valuemax={maxHP}
        aria-valuenow={currentHP}
      >
        <div
          className={`health-bar__fill ${getHealthColorClass()}`}
          style={{ width: `${healthPercentage}%` }}
        />
      </div>
    </div>
  );
}

export default HealthBar;
