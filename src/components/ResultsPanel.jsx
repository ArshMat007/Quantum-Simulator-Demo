import React from "react";

const ResultsPanel = ({ results }) => {
  if (!results) {
    return <div className="results-panel">No results yet</div>;
  }

  return (
    <div className="results-panel">
      <h3>Simulation Results</h3>
      <pre
        style={{
          ffontSize: "14px",
          lineHeight: "1.2em",
          background: "#f5f5f5",
          padding: "10px 14px",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          overflowX: "auto",
          display: "flex",
          flexWrap: "wrap",
          width: "600px",     // make the box wider
          maxHeight: "250px",
          alignItems: "center",
        }}
      >
        {JSON.stringify(results, null, 2)}
      </pre>
    </div>
  );
};

export default ResultsPanel;
