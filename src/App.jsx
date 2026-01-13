import React, { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [theme, setTheme] = useState('dark');
  const [filter, setFilter] = useState('all');

  const addTask = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      setTodos([{ id: Date.now(), text: inputValue, completed: false }, ...todos]);
      setInputValue('');
    }
  };

  const toggleDone = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className={`app-wrapper ${theme}`}>
      <div className="top-background"></div>
      
      <main className="todo-container">
        <header>
          <h1>TODO</h1>
          <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </header>

        <div className="input-area">
          <div className="circle-check"></div>
          <input 
            type="text" 
            placeholder="Create a new todo..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={addTask}
          />
        </div>

        <div className="list-card">
          {filteredTodos.map(todo => (
            <div key={todo.id} className="todo-item">
              <div 
                className={`circle-check clickable ${todo.completed ? 'completed-circle' : ''}`}
                onClick={() => toggleDone(todo.id)}
              >
                {todo.completed && <span className="check-mark">✓</span>}
              </div>
              <p className={todo.completed ? 'text-completed' : ''}>{todo.text}</p>
              <button className="remove-btn" onClick={() => deleteTodo(todo.id)}>✕</button>
            </div>
          ))}

          <div className="footer">
            <span>{todos.filter(t => !t.completed).length} items left</span>
            <div className="filter-desktop">
              <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
              <button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>Active</button>
              <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
            </div>
            <button onClick={() => setTodos(todos.filter(t => !t.completed))}>Clear Completed</button>
          </div>
        </div>
        <p className="hint">Drag and drop to reorder list</p>
      </main>
    </div>
  );
}

export default App;