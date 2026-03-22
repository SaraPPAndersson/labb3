import React, { useState, useEffect } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

//Lagrar alla todos
function ToDoList() {
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("todo-data")) || []);

   function addNewTodo(event, inputValue){
event.preventDefault();

//Bara kollar om input inte är tom
if (!inputValue.trim()) return;

//Skapar nytt todo objekt 
    const newTodo = {text: inputValue, complete: false};
  
    setTodos([...todos, newTodo]);
}

  function completeTodo(index) {
    const updatedList = [...todos];
    updatedList[index].complete = !updatedList[index].complete;
    setTodos(updatedList); //Sparar i state
  }

  function deleteTodo(index) {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    
  };

  useEffect(() => {
    localStorage.setItem("todo-data", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="app-container">
      <h1 className="title">ToDo list</h1>
      {/* <TodoInput setInput={setInput} addNewTodo={addNewTodo} input={input} /> */}
      <TodoInput addNewTodo={addNewTodo} />
      <TodoItem todos={todos} completeTodo={completeTodo} deleteTodo={deleteTodo}/>
    </div>
    
  );
}

export default ToDoList;
