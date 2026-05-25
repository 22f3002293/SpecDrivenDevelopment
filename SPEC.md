# BMI Calculator Specification

## Goal

Build a very simple BMI calculator that lets a user enter height and weight, then shows their BMI and weight category.

## Inputs

- Height in centimeters.
- Weight in kilograms.
- Both values are required.
- Both values must be greater than zero.

## Calculation

BMI is calculated with this formula:

```text
BMI = weightKg / (heightM * heightM)
```

Height is entered in centimeters, so it must be converted to meters first:

```text
heightM = heightCm / 100
```

The displayed BMI should be rounded to 1 decimal place.

## Categories

- BMI below 18.5: Underweight
- BMI from 18.5 to below 25: Normal weight
- BMI from 25 to below 30: Overweight
- BMI 30 or above: Obese

## Acceptance Criteria

- The page shows a title for the BMI calculator.
- The page has one input for height in centimeters.
- The page has one input for weight in kilograms.
- The page has a calculate button.
- When valid values are submitted, the app shows the BMI rounded to 1 decimal place.
- When valid values are submitted, the app shows the correct BMI category.
- When height or weight is zero, negative, or missing, the app asks the user to enter valid values.
- The result updates each time the form is submitted.

## Example Cases

| Height | Weight | Expected BMI | Expected Category |
| --- | --- | --- | --- |
| 170 cm | 65 kg | 22.5 | Normal weight |
| 180 cm | 55 kg | 17.0 | Underweight |
| 165 cm | 75 kg | 27.5 | Overweight |
| 160 cm | 82 kg | 32.0 | Obese |

## Out of Scope

- Saving user history.
- User accounts.
- Imperial units.
- Medical advice.
