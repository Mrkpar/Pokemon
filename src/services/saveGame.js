export function exportSaveFile(gameState) {
  const saveData = JSON.stringify(gameState, null, 2);

  const blob = new Blob([saveData], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "pokemon-save.json";

  link.click();

  URL.revokeObjectURL(url);
}

export function importSaveFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const saveData = JSON.parse(event.target.result);

        resolve(saveData);
      } catch (error) {
        reject("Invalid save file");
      }
    };

    reader.onerror = () => {
      reject("Could not read save file");
    };

    reader.readAsText(file);
  });
}
