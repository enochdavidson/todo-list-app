let todoSequence = 1;

export default function createTodo(text: string, priority: Priority = 'medium'): Todo {
  let id = todoSequence++;
  return {
    id: id,
    text: text,
    completed: false,
    priority: priority,
    createdAt: Date.now(),
  };
}
