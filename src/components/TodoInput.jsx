import React, { useState } from "react";

function TodoInput({ addNewTodo }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    addNewTodo(event, input);
    setInput("");
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          type="text"
          placeholder="Skriv in todo list"
          onChange={(event) => setInput(event.target.value)}
          className="todo-input"
        />

        <button type="submit" className="add-button">
          Lägg till
        </button>
      </form>
    </>
  );
}

export default TodoInput;