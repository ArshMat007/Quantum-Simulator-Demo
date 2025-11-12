# Quantum Circuit Builder

A React-based quantum circuit simulator built with Vite, allowing users to visually construct quantum circuits using drag-and-drop gates and run simulations.

## Features

- **Visual Circuit Builder**: Drag and drop quantum gates (H, X, Y, Z, CX) onto a grid
- **CX Gate Support**: Two-qubit controlled-X gates with control/target visualization
- **Dynamic Qubit Count**: Automatically adjusts based on circuit requirements
- **Simulation Results**: Displays probability distributions from circuit execution
- **JSON Export**: Generates standardized quantum circuit JSON for backend processing

## Project Structure

```
quantum-sim/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── CircuitGrid.jsx      # Main circuit visualization grid
│   │   ├── CircuitGrid.css      # Grid styling
│   │   ├── ResultsPanel.jsx     # Simulation results display
│   │   └── Toolbox.jsx          # Gate selection toolbox
│   ├── hooks/
│   │   └── useCircuitLogic.js   # Circuit state management and JSON generation
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Application styling
│   ├── index.css                # Global styles
│   └── main.jsx                 # Application entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Components

- **CircuitGrid**: Renders the quantum circuit grid with drag-and-drop functionality
- **Toolbox**: Provides draggable gate components (H, X, Y, Z, CX)
- **ResultsPanel**: Shows circuit JSON and simulation results
- **useCircuitLogic**: Manages circuit state, drag/drop logic, and JSON output generation

## JSON Output Format

The application generates quantum circuits in this standardized format:

```json
{
  "gates": [["H"], ["CX"]],
  "wires": [[0], [0, 1]],
  "init": [0, 0],
  "gpu": [0],
  "angle": null
}
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

1. Drag gates from the toolbox onto the circuit grid
2. For CX gates: First drop places the control (●), second drop places the target (⊕)
3. Click "Run Simulation" to generate circuit JSON and view results
4. Results are displayed in the panel below the circuit

## Tech Stack

- **React 18** with Hooks
- **Vite** for fast development and building
- **CSS Modules** for component styling
- **ESLint** for code quality

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
