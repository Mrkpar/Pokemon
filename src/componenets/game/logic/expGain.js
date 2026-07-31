  export function animateExpGain(startExp, gainedExp, setDisplayExp) {
    console.log("Animation started");
    const targetExp = startExp + gainedExp;
    const duration = 1500; // milliseconds
    const steps = 50;
    const increment = (targetExp - startExp) / steps;

    let currentExp = startExp;
    let step = 0;

    const interval = setInterval(() => {
      currentExp += increment;
      step++;

      setDisplayExp(Math.floor(currentExp));

      if (step >= steps) {
        clearInterval(interval);
        setDisplayExp(targetExp);
      }
    }, duration / steps);
  }