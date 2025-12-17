# Sum to N - 3 Algorithms

Three different implementations to calculate the sum from 1 to N.

## Demo

Open `index.html` in your browser to see an interactive demo with:

- Input field to enter N
- Results from 3 different methods
- Execution time comparison for each method

## Methods

### 1. For Loop (`loop.js`)

Iterates from 1 to n and accumulates the sum.

- **Time Complexity**: O(n)
- **Pros**: Easy to understand, straightforward

### 2. Mathematical Formula (`formula.js`)

Uses Gauss formula: `n * (n + 1) / 2`

- **Time Complexity**: O(1)
- **Pros**: Fastest, independent of n

### 3. Recursive (`recursive.js`)

Recursive call: `sum(n) = n + sum(n-1)`

- **Time Complexity**: O(n)
- **Limitation**: Stack overflow for large n (~10,000 in most browsers)
