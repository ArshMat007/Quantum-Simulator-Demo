import "./App.css";
import Toolbox from "./components/Toolbox";
import CircuitGrid from "./components/CircuitGrid";
import ResultsPanel from "./components/ResultsPanel";
import { useCircuitLogic } from "./hooks/useCircuitLogic";
import React from "react";

function App() {
  const {
    todos,
    numQubits,
    updateNumQubits,
    completedTasks,
    onDrag,
    onDrop,
    onDragOver,
    getCircuitJson,
    finalJson,
    setFinalJson,
  } = useCircuitLogic();

  const handleQubitChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0 && value <= 10) {
      updateNumQubits(value);
    }
  };

  const runSimulation = () => {
  const circuit = getCircuitJson();
  console.log("Generated circuit JSON:", JSON.stringify(circuit, null, 2));

  // Wrap inside an object
  setFinalJson({ circuit });
};


  return (
    <div className="App">
      <h2>Quantum Circuit Builder</h2>

      <div className="controls">
        <label style={{ margin: "20px" }}>
          Number of Qubits:
          <input
            type="number"
            value={numQubits}
            onChange={handleQubitChange}
            min="1"
            max="10"
            style={{
              marginLeft: "10px",
              width: "60px",
              padding: "4px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </label>
      </div>

      <Toolbox todos={todos} onDrag={onDrag} />

      <CircuitGrid
        completedTasks={completedTasks}
        onDrop={onDrop}
        onDragOver={onDragOver}
      />

    <div className="simulation-section">
    <ResultsPanel results={finalJson} />
    <button className="run-btn" onClick={runSimulation}>
    Run Simulation
    </button>
    </div>


    </div>
  );
}

export default App;
