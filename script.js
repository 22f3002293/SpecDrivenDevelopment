const form = document.querySelector("#bmi-form");
const result = document.querySelector("#result");
const bmiValue = document.querySelector("#bmi-value");
const bmiMessage = document.querySelector("#bmi-message");
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const categoryItems = document.querySelectorAll(".category-item");
const exampleButtons = document.querySelectorAll(".example-grid button");

function getBmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function clearActiveCategory() {
  categoryItems.forEach((item) => item.classList.remove("is-active"));
}

function highlightCategory(category) {
  clearActiveCategory();

  const activeItem = document.querySelector(`[data-category="${category}"]`);
  if (activeItem) {
    activeItem.classList.add("is-active");
  }
}

function showValidationMessage() {
  result.classList.add("is-error");
  bmiValue.textContent = "--";
  bmiMessage.textContent = "Please enter a valid height and weight.";
  clearActiveCategory();
}

function calculateBmi() {
  const heightCm = Number(heightInput.value);
  const weightKg = Number(weightInput.value);

  if (heightCm <= 0 || weightKg <= 0) {
    showValidationMessage();
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const roundedBmi = bmi.toFixed(1);
  const category = getBmiCategory(bmi);

  result.classList.remove("is-error");
  bmiValue.textContent = roundedBmi;
  bmiMessage.textContent = `Category: ${category}.`;
  highlightCategory(category);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateBmi();
});

exampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    heightInput.value = button.dataset.height;
    weightInput.value = button.dataset.weight;

    calculateBmi();
  });
});
