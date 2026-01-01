/**
 * In-Memory Todo Store
 * Simple storage implementation using an array
 * Can be easily replaced with database implementation later
 */

import { Todo, CreateTodoInput, UpdateTodoInput } from '@/types';

/**
 * In-memory storage for todos
 * In production, this would be replaced with a database
 */
let todos: Todo[] = [];

/**
 * Get all todos sorted by creation date (newest first)
 */
export function getAllTodos(): Todo[] {
    return [...todos].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

/**
 * Get a single todo by ID
 * @param id - UUID of the todo
 * @returns Todo if found, undefined otherwise
 */
export function getTodoById(id: string): Todo | undefined {
    return todos.find((todo) => todo.id === id);
}

/**
 * Create a new todo
 * @param input - Todo creation input
 * @returns Newly created todo
 */
export function createTodo(input: CreateTodoInput): Todo {
    const now = new Date().toISOString();

    const todo: Todo = {
        id: crypto.randomUUID(),
        text: input.text.trim(),
        completed: false,
        createdAt: now,
        updatedAt: now,
    };

    todos.push(todo);
    return todo;
}

/**
 * Update an existing todo
 * @param id - UUID of the todo to update
 * @param input - Fields to update
 * @returns Updated todo if found, null otherwise
 */
export function updateTodo(
    id: string,
    input: UpdateTodoInput
): Todo | null {
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return null;
    }

    const updated: Todo = {
        ...todos[index],
        ...(input.text !== undefined && { text: input.text.trim() }),
        ...(input.completed !== undefined && { completed: input.completed }),
        updatedAt: new Date().toISOString(),
    };

    todos[index] = updated;
    return updated;
}

/**
 * Delete a todo
 * @param id - UUID of the todo to delete
 * @returns true if deleted, false if not found
 */
export function deleteTodo(id: string): boolean {
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return false;
    }

    todos.splice(index, 1);
    return true;
}

/**
 * Clear all todos (useful for testing)
 */
export function clearAllTodos(): void {
    todos = [];
}

/**
 * Get todo count
 */
export function getTodoCount(): number {
    return todos.length;
}
