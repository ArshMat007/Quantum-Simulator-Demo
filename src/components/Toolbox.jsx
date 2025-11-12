import React from "react";
import "./Toolbox.css";

export default function Toolbox({ todos, onDrag }) {
  return (
    <div className="toolbox">
      {todos.map((todo) => (
        <div
          key={todo.taskID}
          draggable
          onDrag={(e) => onDrag(e, todo)}
          className="gate-btn"
        >
          {todo.task}
        </div>
      ))}
    </div>
  );
}
