import { useState } from "react";
import TodoList from "./components/ TodoList";
import FilterBar from "./components/FilterBar";
import "./index.css"

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className={dark ? "dark" : ""}>
      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onAdd={addTodo}
      />

      <FilterBar
        setFilter={setFilter}
        clearCompleted={clearCompleted}
      />
    </div>
  );
}

export default App;
