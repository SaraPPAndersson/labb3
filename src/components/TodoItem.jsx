import React from "react";

function TodoItem({ todos, completeTodo, deleteTodo }) {
  return (
    <div className="list-container">
      {todos.length > 0 ? (
        <div>
          <ul className="added-list">
            {todos.map((todo, index) => (
              <div className="todo-items" key={index}>
                <p className={todo.complete ? "completed" : ""}>{todo.text}</p>
                <div className="buttons">
                <button onClick={() => deleteTodo(index)}>🗑️</button>
                <button onClick={() => completeTodo(index)}>{todo.complete ? "🟩" : "🟥"}</button>
                </div>
              </div>
            ))}
          </ul>
        </div>
      ) : (
        <p>Lägg till en todo</p>
      )}
    </div>
  );
}

export default TodoItem;
