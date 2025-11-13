import TodoItem from "./TodoItem";

interface Props {
  items: Todo[];
  handleRemove: (id: number) => void;
  toggleComplete: (id: number) => void;
  handleEdit: (id: number, text: string) => void;
  handlePriorityChange: (id: number, priority: Priority) => void;
}

export default function TodoList({
  items,
  handleRemove,
  toggleComplete,
  handleEdit,
  handlePriorityChange,
}: Props) {
  return (
    <div className="todo-list">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          todo={item}
          handleRemove={handleRemove}
          toggleComplete={toggleComplete}
          handleEdit={handleEdit}
          handlePriorityChange={handlePriorityChange}
        />
      ))}
    </div>
  );
}
