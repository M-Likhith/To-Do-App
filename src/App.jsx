import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      title: text
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));

    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "DELETE"
    });
  };

  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div className="container">
        <TodoForm addTodo={addTodo} />

        <input
          className="search"
          type="text"
          placeholder="Search todo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TodoList todos={filteredTodos} deleteTodo={deleteTodo} />
      </div>
    </div>
  );
}

export default App;