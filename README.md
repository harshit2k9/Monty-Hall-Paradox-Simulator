# Monty Hall Paradox Simulator

A small interactive three-door Monty Hall simulation. Choose a door, observe the host reveal a goat behind one of the unchosen doors, then decide whether to stay or switch.

## Run locally

1. Clone this repository.
2. Open `index.html` in a modern browser or serve the folder with a static server.
3. Pick one of the three doors, then choose **Stay** or **Switch**.

The interface uses p5.js from a public CDN.

## What the simulation demonstrates

Under the standard Monty Hall rules, the initial choice has a 1/3 chance of hiding the prize. The host knows where the prize is and deliberately reveals a goat behind an unchosen door. Switching therefore wins with probability 2/3, while staying wins with probability 1/3, assuming the host always follows those rules.

The page also tracks observed outcomes separately for switch and stay decisions. These empirical rates fluctuate in small samples and approach the theoretical probabilities only over many independent rounds.

## Files

- `index.html` — page shell and p5.js dependency.
- `script.js` — door state, host reveal, player decisions, and running statistics.
- `style.css` — basic layout and door/button styling.

This is an educational browser demo; it has no backend or automated test suite.
