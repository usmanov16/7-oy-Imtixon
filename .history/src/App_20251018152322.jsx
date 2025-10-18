import React from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./features/TodoForm/todoForm.jsx";

function App() {
  return (
    <div className="flex items-center justify-center flex-col mt-10 gap-5">
      <TodoForm />

      <TodoList />
    </div>
  );
}

export default App;
