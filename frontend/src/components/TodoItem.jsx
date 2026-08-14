import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const date = new Date(todo.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const priorityIcons = {
    high:   'arrow_upward',
    medium: 'drag_handle',
    low:    'arrow_downward',
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed-item' : ''}`}>
      {/* Custom Checkbox */}
      <label className="custom-checkbox" title={todo.completed ? 'Mark incomplete' : 'Mark complete'}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, !todo.completed)}
        />
        <span className="checkbox-visual">
          <span className="material-icons-round">check</span>
        </span>
      </label>

      {/* Body */}
      <div className="todo-body">
        <span className={`todo-text ${todo.completed ? 'done' : ''}`}>
          {todo.text}
        </span>
        <div className="todo-meta">
          <span className={`priority-badge ${todo.priority || 'medium'}`}>
            <span className="material-icons-round">
              {priorityIcons[todo.priority] || 'drag_handle'}
            </span>
            {todo.priority || 'medium'}
          </span>
          <span className="category-badge">
            <span className="material-icons-round">label</span>
            {todo.category || 'General'}
          </span>
          <span className="todo-date">
            <span className="material-icons-round">schedule</span>
            {date}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="todo-actions">
        <button
          className="action-btn delete"
          onClick={() => onDelete(todo._id)}
          aria-label="Delete task"
          title="Delete task"
        >
          <span className="material-icons-round">delete_outline</span>
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
