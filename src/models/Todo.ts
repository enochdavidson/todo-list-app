type Priority = 'low' | 'medium' | 'high';

interface Todo {
    id: number
    text: string,
    completed: boolean
    priority: Priority
    createdAt: number
}