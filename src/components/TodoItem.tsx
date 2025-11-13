import { memo, useState } from "react";

interface Props {
  todo: Todo;
  handleRemove: (id: number) => void;
  toggleComplete: (id: number) => void;
  handleEdit: (id: number, text: string) => void;
  handlePriorityChange: (id: number, priority: Priority) => void;
}

function TodoItem({ todo, handleRemove, toggleComplete, handleEdit, handlePriorityChange }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      handleEdit(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return '#ff4757';
      case 'medium':
        return '#ffa502';
      case 'low':
        return '#1e90ff';
      default:
        return '#ddd';
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
      <input
        className="todo-item-checkbox"
        type="checkbox"
        name="complete"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
        aria-label="Mark as complete"
      />

      {isEditing ? (
        <input
          className="todo-edit-input"
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <label
          className={`todo-text ${todo.completed ? "todo-item-completed" : ""}`}
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {todo.text}
        </label>
      )}

      <select
        className="priority-select"
        value={todo.priority}
        onChange={(e) => handlePriorityChange(todo.id, e.target.value as Priority)}
        style={{ borderColor: getPriorityColor(todo.priority) }}
        aria-label="Priority"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button
        className="edit-btn"
        onClick={() => setIsEditing(!isEditing)}
        aria-label="Edit todo"
      >
        ✏️
      </button>

      <button
        className="delete-btn"
        onClick={() => handleRemove(todo.id)}
        aria-label="Delete todo"
      >
        🗑️
      </button>
    </div>
  );
}

export default memo(TodoItem);
