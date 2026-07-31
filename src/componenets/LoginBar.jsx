import React, { useEffect, useState } from "react";

function getSavedTrainerName() {
  return localStorage.getItem("trainerName") ?? "";
}

function LoginBar({ onTrainerChange }) {
  const [trainerName, setTrainerName] = useState(getSavedTrainerName);

  const [activeTrainer, setActiveTrainer] = useState(getSavedTrainerName);

  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    onTrainerChange?.(activeTrainer || null);
  }, [activeTrainer, onTrainerChange]);

  function handleLogin(event) {
    event.preventDefault();

    const cleanedName = trainerName.trim();

    if (cleanedName.length < 2) {
      setLoginError("Trainer name must contain at least 2 characters.");

      return;
    }

    localStorage.setItem("trainerName", cleanedName);

    setTrainerName(cleanedName);
    setActiveTrainer(cleanedName);
    setLoginError("");
  }

  function handleLogout() {
    localStorage.removeItem("trainerName");

    setTrainerName("");
    setActiveTrainer("");
    setLoginError("");
  }

  return (
    <header className="trainer-login-bar">
      <div className="trainer-login-brand">
        <span className="trainer-login-light" />

        <div>
          <small>Trainer Network</small>
          <strong>Field Access Terminal</strong>
        </div>
      </div>

      {activeTrainer ? (
        <div className="trainer-session">
          <div>
            <small>Active trainer</small>
            <strong>{activeTrainer}</strong>
          </div>

          <span className="trainer-session-status">Online</span>

          <button
            type="button"
            className="trainer-logout-button"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      ) : (
        <form className="trainer-login-form" onSubmit={handleLogin}>
          <label htmlFor="trainer-name">Trainer name</label>

          <input
            id="trainer-name"
            type="text"
            value={trainerName}
            minLength="2"
            maxLength="20"
            autoComplete="username"
            placeholder="Enter trainer name"
            onChange={(event) => setTrainerName(event.target.value)}
          />

          <button type="submit">Log In</button>

          {loginError && (
            <p className="trainer-login-error" role="alert">
              {loginError}
            </p>
          )}
        </form>
      )}
    </header>
  );
}

export default LoginBar;
