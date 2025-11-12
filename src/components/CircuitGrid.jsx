import React from "react";
import "./CircuitGrid.css";

/**
 * CircuitGrid Component
 * ----------------------
 * Renders a grid of qubit wires and placed quantum gates.
 * Supports:
 * - Single-qubit gates (X, Y, Z, H)
 * - Two-qubit CX (CNOT) gates with vertical connector
 * - Visual feedback for pending CX control placement
 */

const CircuitGrid = ({
  completedTasks,
  onDrop,
  onDragOver,
  pendingCX, // new: pending CX control placement info
}) => {
  // Helper to find CX gates in a column
  const getCxInfo = (colIndex) => {
    const cxCells = completedTasks
      .map((row, i) => (typeof row[colIndex] === 'string' && row[colIndex].startsWith("CX_") ? { type: row[colIndex], row: i } : null))
      .filter(Boolean);

    const control = cxCells.find((c) => c.type === "CX_CONTROL");
    const target = cxCells.find((c) => c.type === "CX_TARGET");

    if (control && target) {
      const minRow = Math.min(control.row, target.row);
      const maxRow = Math.max(control.row, target.row);
      return { controlRow: control.row, targetRow: target.row, minRow, maxRow };
    }
    return { controlRow: null, targetRow: null, minRow: null, maxRow: null };
  };

  return (
    <div className="circuit-grid">
      {completedTasks.map((taskLine, rowIndex) => (
        <div key={rowIndex} className="wire-row">
          {taskLine.map((task, colIndex) => {
            const { controlRow, targetRow, minRow, maxRow } = getCxInfo(colIndex);

            const isControl = rowIndex === controlRow;
            const isTarget = rowIndex === targetRow;
            const isLine =
              minRow !== null && maxRow !== null && rowIndex > minRow && rowIndex < maxRow;

            return (
              <div
                key={colIndex}
                className={`wire-cell ${
                  pendingCX?.col === colIndex && pendingCX?.row === rowIndex
                    ? "pending-control"
                    : ""
                }`}
                onDrop={(event) => onDrop(event, rowIndex, colIndex)}
                onDragOver={onDragOver}
              >
                {/* Pending CX visual feedback */}
                {pendingCX &&
                  pendingCX.col === colIndex &&
                  pendingCX.row === rowIndex &&
                  <span className="pending-dot">●</span>}

                {/* CX gate visuals */}
                {isControl && <span className="cx-control">●</span>}
                {isTarget && <span className="cx-target">⊕</span>}
                {isLine && <div className="cx-line"></div>}

                {/* Single-qubit gate rendering */}

                {typeof task === 'string' && !task.startsWith("CX_") && task !== "1" && <span className="gate-text">{task}</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default CircuitGrid;
