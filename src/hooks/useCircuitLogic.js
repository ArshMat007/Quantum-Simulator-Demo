import { useState, useRef } from "react";

export const useCircuitLogic = () => {
  const uniqueId = useRef(0);

  // Gates available
  const todos = [
    { taskID: 1, task: "Z" },
    { taskID: 2, task: "X" },
    { taskID: 3, task: "Y" },
    { taskID: 4, task: "H" },
    { taskID: 5, task: "∙" }, // CX gate
  ];

  const [numQubits, setNumQubits] = useState(3);

  // Grid (3 qubits × 5 columns)
  const [completedTasks, setCompletedTasks] = useState(
    Array(3)
      .fill()
      .map(() => Array(5).fill(1))
  );

  const [draggedTask, setDraggedTask] = useState({});
  const [finalJson, setFinalJson] = useState(null);
  const [pendingCX, setPendingCX] = useState(null);

  const onDrag = (event, todo) => {
    event.preventDefault();
    setDraggedTask({ ...todo, id: uniqueId.current });
    uniqueId.current += 1;
  };

  const onDrop = (event, rowIndex, colIndex) => {
    event.preventDefault();

    // CX (control/target) handling
    if (draggedTask.task === "CX") {
      if (!pendingCX) {
        // First drop (control)
        const updated = completedTasks.map((row, i) =>
          row.map((cell, j) =>
            i === rowIndex && j === colIndex ? "CX_CONTROL" : cell
          )
        );
        setCompletedTasks(updated);
        setPendingCX({ colIndex, control: rowIndex });
        return;
      }

      if (pendingCX.colIndex !== colIndex) {
        alert("❌ CX gate must be in the same column!");
        return;
      }

      const updated = completedTasks.map((row, i) =>
        row.map((cell, j) => {
          if (j === pendingCX.colIndex && i === pendingCX.control)
            return "CX_CONTROL";
          if (j === colIndex && i === rowIndex) return "CX_TARGET";
          return cell;
        })
      );

      setCompletedTasks(updated);
      setPendingCX(null);
      setDraggedTask({});
      return;
    }

    // Single-qubit gate handling
    if (draggedTask.id !== undefined) {
      const updated = completedTasks.map((row, i) =>
        i === rowIndex
          ? row.map((cell, j) =>
              j === colIndex ? draggedTask.task : cell
            )
          : row
      );
      setCompletedTasks(updated);
    }

    setDraggedTask({});
  };

  const onDragOver = (event) => event.preventDefault();

  // Generate JSON for backend
const getCircuitJson = () => {
  const data = {}; // internal dictionary
  const numCols = completedTasks[0].length;

  for (let col = 0; col < numCols; col++) {
    data[col] = { gates: [], qubits: [] };

    completedTasks.forEach((row, rowIndex) => {
      const gate = row[col];
      if (gate && gate !== 1) {
        data[col].gates.push(gate);
        data[col].qubits.push(rowIndex);
      }
    });
  }

  // Convert the dictionary into final grouped arrays
  const gatesArray = [];
  const qubitsArray = [];

  Object.values(data).forEach((colData) => {
    if (colData.gates.length > 0) {
      gatesArray.push(colData.gates);
      qubitsArray.push(colData.qubits);
    }
  });

  // Final dictionary output (for future API use)
  const jsonData = {
    gates: gatesArray,
    qubits: qubitsArray,
    inputs: Array(completedTasks.length).fill(0), // e.g., [0,0,...]
    outputs: [0], // placeholder for future output logic
  };

  console.log("✅ Circuit JSON:", JSON.stringify(jsonData, null, 2));
  return jsonData;
};


const updateNumQubits = (newNum) => {
  setNumQubits(newNum);

  setCompletedTasks((prev) => {
    const currentRows = prev.length;
    const numCols = prev[0]?.length || 5;

    if (newNum > currentRows) {
      // Add new empty rows
      const newRows = Array(newNum - currentRows)
        .fill()
        .map(() => Array(numCols).fill(1));
      return [...prev, ...newRows];
    } else {
      // Remove extra rows if reducing qubits
      return prev.slice(0, newNum);
    }
  });
};


  return {
    todos,
    numQubits,
    updateNumQubits,
    completedTasks,
    setCompletedTasks,
    draggedTask,
    setDraggedTask,
    finalJson,
    setFinalJson,
    pendingCX,
    onDrag,
    onDrop,
    onDragOver,
    getCircuitJson,
  };
};
