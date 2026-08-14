import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TodoList from './components/TodoList';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CATEGORIES = ['General', 'Study', 'Assignment', 'Project', 'Personal', 'Work'];

const FILTERS = [
  { key: 'all',       label: 'All',       icon: 'filter_list' },
  { key: 'active',    label: 'Active',    icon: 'radio_button_unchecked' },
  { key: 'completed', label: 'Done',      icon: 'check_circle_outline' },
  { key: 'high',      label: 'High',      icon: 'arrow_upward' },
  { key: 'medium',    label: 'Medium',    icon: 'drag_handle' },
  { key: 'low',       label: 'Low',       icon: 'arrow_downward' },
];

function App() {
  const [todos, setTodos]           = useState([]);
  const [inputText, setInputText]   = useState('');
  const [priority, setPriority]     = useState('medium');
  const [category, setCategory]     = useState('General');
  const [filter, setFilter]         = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        await axios.get(`${API_URL}/set-cookie`, { withCredentials: true });
        const res = await axios.get(`${API_URL}/todos`, { withCredentials: true });
        setTodos(res.data);
      } catch (err) {
        setError('Could not connect to the server. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    try {
      const res = await axios.post(
        `${API_URL}/todos`,
        { text: inputText, priority, category },
        { withCredentials: true }
      );
      setTodos([res.data, ...todos]);
      setInputText('');
    } catch {
      alert('Failed to add task.');
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const res = await axios.put(
        `${API_URL}/todos/${id}`,
        { completed },
        { withCredentials: true }
      );
      setTodos(todos.map(t => (t._id === id ? res.data : t)));
    } catch {
      alert('Failed to update task.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/todos/${id}`, { withCredentials: true });
      setTodos(todos.filter(t => t._id !== id));
    } catch {
      alert('Failed to delete task.');
    }
  };

  const handleClearCompleted = async () => {
    const completed = todos.filter(t => t.completed);
    await Promise.all(
      completed.map(t => axios.delete(`${API_URL}/todos/${t._id}`, { withCredentials: true }))
    );
    setTodos(todos.filter(t => !t.completed));
  };

  // Derived stats
  const total          = todos.length;
  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount   = total - completedCount;
  const progress       = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="header-icon-row">
          <span className="material-icons-round">task_alt</span>
          <h1>To Do List</h1>
        </div>
        <span className="date-line">{today}</span>
      </header>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="material-icons-round stat-icon">format_list_bulleted</span>
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-card">
          <span className="material-icons-round stat-icon green">check_circle</span>
          <div className="stat-value">{completedCount}</div>
          <div className="stat-label">Done</div>
        </div>
        <div className="stat-card">
          <span className="material-icons-round stat-icon amber">pending</span>
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending</div>
        </div>
      </div>

      {/* Progress */}
      {total > 0 && (
        <div className="progress-container">
          <div className="progress-header">
            <span>Overall Progress</span>
            <span>{progress}% complete</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Add Task */}
      <div className="add-task-card">
        <div className="section-label">
          <span className="material-icons-round">add_circle_outline</span>
          New Task
        </div>
        <form onSubmit={handleAddTodo}>
          <div className="form-row">
            <input
              id="task-input"
              className="task-input"
              type="text"
              placeholder="What needs to be done?"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              autoComplete="off"
            />
            <button className="add-btn" type="submit">
              <span className="material-icons-round">add</span>
              Add Task
            </button>
          </div>
          <div className="form-options">
            <select
              id="priority-select"
              className="form-select"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <select
              id="category-select"
              className="form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </form>
      </div>

      {/* Search + Filters */}
      <div className="controls">
        <div className="search-wrapper">
          <span className="material-icons-round search-icon-el">search</span>
          <input
            id="search-input"
            className="search-input"
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-bar">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-btn ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              <span className="material-icons-round">{f.icon}</span>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Completed */}
      {completedCount > 0 && (
        <div className="list-actions">
          <button className="clear-btn" onClick={handleClearCompleted}>
            <span className="material-icons-round">delete_sweep</span>
            Clear {completedCount} completed
          </button>
        </div>
      )}

      {/* Task List */}
      {loading ? (
        <p className="status-msg">Loading tasks...</p>
      ) : error ? (
        <p className="status-msg error-msg">{error}</p>
      ) : (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          filter={filter}
          searchQuery={searchQuery}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        Built with
        <span className="material-icons-round">favorite</span>
        using MERN Stack &mdash; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;
