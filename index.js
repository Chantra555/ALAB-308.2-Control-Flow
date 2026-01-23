// Constants
alert("JS file loaded!"); 
const PI = 3.1415;
const radius = 5; // meters
const minSpacePerPlant = 0.8; // m² per plant
const initialPlants = 20;

// Garden calculations
const gardenArea = PI * radius * radius;
const maxPlants = Math.floor(gardenArea / minSpacePerPlant);

// Function to calculate plant growth
function plantAmount(weeks) {
  return initialPlants * Math.pow(2, weeks);
}

// Function to decide action
function plantAction(plantCount) {
  const capacityPercent = (plantCount / maxPlants) * 100;

  if (capacityPercent > 80) return "Prune 🌿";
  if (capacityPercent >= 50) return "Monitor 👀";
  return "Plant 🌱";
}

// Function called when button is clicked
function showAction() {
  const weeksInput = document.getElementById("weeks");

  if (weeksInput.value === "") {
    alert("Please enter the number of weeks");
    return;
  }

  const weeks = Number(weeksInput.value);
  const plantCount = plantAmount(weeks);
  const action = plantAction(plantCount);

  // Update the page
  document.getElementById("amountPlants").textContent =
    `After ${weeks} week(s), there are ${plantCount} plants.`;

  document.getElementById("result").textContent =
    `Recommended Action: ${action}`;
}
