# ⚛️ Quantum Coin Flipper

An interactive visualization of quantum mechanics through one of its simplest possible systems: a single qubit modeled as a coin toss.

![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Overview

When a coin is modeled as a qubit and a Hadamard gate is applied, the qubit enters **superposition** — a uniquely quantum state where it exists as both Heads (|0⟩) and Tails (|1⟩) simultaneously, each with equal probability. Upon measurement, this superposition **collapses**, and the qubit resolves to a single definite outcome.

Unlike a classical coin, whose result is physically determined the moment it leaves your hand, a quantum coin has no definite value until the moment it is observed. This distinction — between information that is merely hidden versus reality that is genuinely undetermined — lies at the heart of quantum mechanics.

> **Note:** This simulator runs entirely in the browser using classical computation. It accurately models quantum behavior mathematically, but does not execute on actual quantum hardware. True quantum randomness requires a real quantum computer or quantum random number generator.

## Features

- **Animated 3D Coin** — Realistic flip animation with distinct Heads (👑) and Tails (🦅) faces
- **Superposition Visualization** — Purple gradient glow effect when the qubit is in the |+⟩ state
- **Dual Mode Comparison**
  - ⚛️ Quantum: Hadamard gate → superposition → measurement collapse
  - 🎲 Classical: Simple probabilistic coin flip
- **Manual Quantum Controls** — Reset to |0⟩ and apply Hadamard gate independently
- **Real-time Probabilities** — Live display of measurement probabilities as gates are applied
- **Statistics Tracking** — Side-by-side comparison of quantum vs classical outcomes
- **Batch Trials** — Run 10, 100, or 1000 trials instantly to observe statistical convergence

## How It Works

### Quantum State Representation

The qubit state is represented as:

```
|ψ⟩ = α|0⟩ + β|1⟩
```

where |α|² + |β|² = 1, and:
- |0⟩ = Heads (α = 1, β = 0)
- |1⟩ = Tails (α = 0, β = 1)

### Hadamard Gate

The Hadamard transformation creates equal superposition:

```
H|0⟩ = (|0⟩ + |1⟩) / √2
H|1⟩ = (|0⟩ - |1⟩) / √2
```

After applying H to |0⟩, the qubit has a 50% probability of collapsing to either state upon measurement.

### Measurement

Measurement probabilities are determined by the squared amplitudes:
- P(Heads) = |α|²
- P(Tails) = |β|²

Upon measurement, the superposition collapses to a definite state.

## Installation

### Prerequisites

- Node.js 16+
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/quantum-coin-flipper.git
cd quantum-coin-flipper

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

## Usage

1. **Select a mode** — Toggle between Quantum (⚛️) and Classical (🎲)
2. **Flip the coin** — Press the FLIP button to execute a coin toss
3. **Observe the result** — Watch the coin animate and land on Heads or Tails
4. **Explore quantum controls** (Quantum mode only):
   - **Reset |0⟩** — Initialize the qubit to the Heads state
   - **Hadamard** — Apply the H gate to create superposition
5. **Run batch trials** — Use +10, +100, or +1000 to compare statistical outcomes

## Project Structure

```
quantum-coin-flipper/
├── src/
│   ├── components/
│   │   └── index.jsx   # Main application component
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## Technical Details

| Aspect | Implementation |
|--------|----------------|
| Framework | React 18+ |
| State Management | React useState hooks |
| Animation | CSS transforms + JavaScript intervals |
| Quantum Math | Native JavaScript (no external libraries) |
| Styling | Inline styles with CSS-in-JS |

## The Quantum vs Classical Distinction

Both quantum and classical coin flips produce statistically identical 50/50 outcomes. The fundamental difference is philosophical and physical:

| Classical Coin | Quantum Coin |
|---------------|--------------|
| Outcome is predetermined by physics | Outcome does not exist until measured |
| Randomness from ignorance | Randomness is fundamental |
| "I don't know which" | "Neither, yet" |
| Epistemic uncertainty | Ontological indeterminacy |

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by the fundamental principles of quantum mechanics
- Built as an educational tool for understanding superposition and measurement

---

<p align="center">
  <strong>⚛️ Quantum mechanics made tangible ⚛️</strong>
</p>
