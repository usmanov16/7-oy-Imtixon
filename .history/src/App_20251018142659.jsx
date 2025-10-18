import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="app">
      <h1>📝 Todo List</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
