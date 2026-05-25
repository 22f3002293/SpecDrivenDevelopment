# Design

## Overview

The BMI calculator is a small static web app made with HTML, CSS, and JavaScript.

The app has three main parts:

- A form for height and weight input.
- A calculation function that computes BMI.
- A result area that displays BMI, category, or validation feedback.

## User Interface

The page contains:

- A heading: `BMI Calculator`
- A short instruction message.
- A height input labeled `Height (cm)`.
- A weight input labeled `Weight (kg)`.
- A `Calculate` button.
- A result box.

## Behavior

1. User enters height in centimeters.
2. User enters weight in kilograms.
3. User clicks Calculate.
4. JavaScript prevents the default form submit.
5. JavaScript reads both input values.
6. If either value is invalid, the app shows a validation message.
7. If both values are valid, the app calculates BMI.
8. The app chooses the correct category.
9. The app displays the final result.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and form |
| `style.css` | Visual styling |
| `script.js` | BMI logic and form behavior |
| `SPEC.md` | High-level specification |
| `specs/bmi-calculator/requirements.md` | Detailed requirements |
| `specs/bmi-calculator/design.md` | Design and app flow |
| `specs/bmi-calculator/tasks.md` | Implementation checklist |

## Validation Rules

- Height must be a number greater than 0.
- Weight must be a number greater than 0.
- Missing values are invalid.

## Out of Scope

- Backend server.
- Database.
- Login.
- Medical recommendations.
- Unit conversion between metric and imperial.
