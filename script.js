const form = document.querySelector("#bmi-form");
const result = document.querySelector("#result");

function getBmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const heightCm = Number(document.querySelector("#height").value);
  const weightKg = Number(document.querySelector("#weight").value);

  if (heightCm <= 0 || weightKg <= 0) {
    result.textContent = "Please enter a valid height and weight.";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const roundedBmi = bmi.toFixed(1);
  const category = getBmiCategory(bmi);

  result.textContent = `Your BMI is ${roundedBmi}. Category: ${category}.`;
});
