const tips = [
  "Check the soil with a finger before watering.",
  "Most indoor plants like bright, indirect light.",
  "Pots need drainage holes so roots don't rot.",
  "Wipe dusty leaves so they can take in more light."
];

const button = document.getElementById("tip-button");
const tip = document.getElementById("tip");
let next = 0;

button.addEventListener("click", () => {
  tip.textContent = tips[next];
  next = (next + 1) % tips.length;
});
