import TodoList from "./TodoList";
import { todoItems } from "../data/data";
import TodoForm from "./TodoForm";
import { useCallback, useState, useEffect } from "react";

type FilterType = 'all' | 'active' | 'completed';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : todoItems;
  });
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchText, setSearchText] = useState('');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleAdd = useCallback((todo: Todo) => {
    setTodos((prev) => [...prev, todo]);
  }, []);

  const handleRemove = useCallback((id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleEdit = useCallback((id: number, text: string) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text } : item))
    );
  }, []);

  const handlePriorityChange = useCallback((id: number, priority: Priority) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, priority } : item))
    );
  }, []);

  const toggleComplete = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            completed: !item.completed,
          };
        } else {
          return item;
        }
      })
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  }, []);

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed);
    const matchesSearch = todo.text.toLowerCase().includes(searchText.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <div className="header">
        <h1 className="title">My Tasks</h1>
        <button
          className="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <div className="stats">
        <div className="stat-item">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{stats.active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search todos..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <TodoList
        items={filteredTodos}
        handleRemove={handleRemove}
        toggleComplete={toggleComplete}
        handleEdit={handleEdit}
        handlePriorityChange={handlePriorityChange}
      />

      {filteredTodos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p className="empty-text">
            {searchText
              ? 'No todos found'
              : filter === 'completed'
              ? 'No completed todos yet'
              : filter === 'active'
              ? 'No active todos'
              : 'No todos yet. Add one below!'}
          </p>
        </div>
      )}

      <TodoForm handleAdd={handleAdd} />

      {stats.completed > 0 && (
        <button className="clear-completed" onClick={clearCompleted}>
          Clear Completed ({stats.completed})
        </button>
      )}
    </div>
  );
}

export default App;
