# Requirements

## Feature: BMI Calculator

As a user, I want to enter my height and weight so that I can calculate my BMI and see my BMI category.

## Functional Requirements

1. The app must show a BMI calculator page.
2. The app must accept height in centimeters.
3. The app must accept weight in kilograms.
4. The app must calculate BMI using:

   ```text
   BMI = weightKg / (heightM * heightM)
   ```

5. The app must convert centimeters to meters before calculating BMI.
6. The app must show the BMI rounded to 1 decimal place.
7. The app must show one BMI category with the result.
8. The app must show a validation message when height or weight is missing or invalid.

## BMI Categories

| BMI Range | Category |
| --- | --- |
| Less than 18.5 | Underweight |
| 18.5 to less than 25 | Normal weight |
| 25 to less than 30 | Overweight |
| 30 or above | Obese |

## Acceptance Criteria

- Given valid height and weight, when the user clicks Calculate, then the app shows BMI and category.
- Given height 170 and weight 65, when the user clicks Calculate, then the app shows BMI 22.5 and category Normal weight.
- Given height 180 and weight 55, when the user clicks Calculate, then the app shows BMI 17.0 and category Underweight.
- Given height 165 and weight 75, when the user clicks Calculate, then the app shows BMI 27.5 and category Overweight.
- Given height 160 and weight 82, when the user clicks Calculate, then the app shows BMI 32.0 and category Obese.
- Given invalid input, when the user clicks Calculate, then the app shows a validation message.
