# Promise-based Recruitment Evaluation System

A JavaScript assignment that simulates a company's recruitment process using **Promises**. The system evaluates candidates through three sequential stages, each implemented as a Promise-returning function.

## Stages

1. **Coding Assessment** — Checks if the candidate's average coding score meets the cutoff.
2. **Technical Interview** — Checks if the candidate's average technical interview score meets the cutoff.
3. **Final Selection Review** — Calculates the combined average of both stages and checks against the final cutoff.

## How It Works

- Each function accepts marks/scores and a cutoff value.
- Each function returns a **Promise** that resolves or rejects after a **2-second delay** using `setTimeout`.
- All three stages are chained using `.then()` and `.catch()`.

## Functions

| Function | Parameters | Resolves | Rejects |
|---|---|---|---|
| `codingScoreCheck(marks, cutoff)` | Array of marks, cutoff score | Average score (if >= cutoff) | `"Sorry, you have not cleared the Coding Assessment."` |
| `technicalInterviewCheck(marks, cutoff)` | Array of marks, cutoff score | Average score (if >= cutoff) | `"Sorry, you have not cleared the Technical Interview."` |
| `finalSelectionCheck(codingAvg, techAvg, cutoff)` | Coding avg, Technical avg, cutoff | Final average (if >= cutoff) | `"Sorry, you have not cleared the final selection cutoff."` |

## How to Run

```bash
node recruitment.js
```

## Output

```
Coding Assessment Cleared! Average Score: 84
Technical Interview Cleared! Average Score: 82.8
Congratulations! You have been selected! Final Average Score: 83.4
```

## Tech Stack

- JavaScript (Node.js)
- Promises, setTimeout, .then(), .catch()
