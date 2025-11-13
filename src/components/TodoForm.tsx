import React, { memo, useState } from "react";
import createTodo from "../models/todo-factory";

interface TodoFormProps {
  handleAdd: (todo: Todo) => void;
}
function TodoForm({ handleAdd }: TodoFormProps) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  const onChangeText = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text.trim() !== "") {
      handleAdd(createTodo(text, priority));
      setText("");
      setPriority("medium");
    }
  };

  return (
    <form className="todo-form" onSubmit={submitForm}>
      <input
        className="todo-input"
        type="text"
        name="content"
        id="todo-content"
        value={text}
        onChange={onChangeText}
        placeholder="Add a new task..."
      />
      <select
        className="priority-select-form"
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        aria-label="Select priority"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button className="todo-add-button" type="submit">
        + Add
      </button>
    </form>
  );
}

export default memo(TodoForm);
