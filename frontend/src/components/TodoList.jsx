import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, filter, searchQuery }) => {
  const filtered = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active'    && !todo.completed) ||
      (filter === 'completed' &&  todo.completed) ||
      (filter === 'high'      &&  todo.priority === 'high') ||
      (filter === 'medium'    &&  todo.priority === 'medium') ||
      (filter === 'low'       &&  todo.priority === 'low');

    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        <span className="material-icons-round">assignment</span>
        <p>
          {searchQuery
            ? 'No tasks match your search.'
            : 'No tasks here. Add one above!'}
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {filtered.map(todo => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
