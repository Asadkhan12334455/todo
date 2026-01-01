/**
 * useTodos Hook
 * Manages todo state and provides CRUD operations with optimistic updates
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { todosApi, ApiError } from '@/lib/api/client';
import type { Todo, CreateTodoInput, UpdateTodoInput } from '@/types';

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    /**
     * Fetch all todos from API
     */
    const fetchTodos = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const { todos: fetchedTodos } = await todosApi.getAll();
            setTodos(fetchedTodos);
        } catch (err) {
            const errorMessage =
                err instanceof ApiError ? err.message : 'Failed to load todos';
            setError(errorMessage);
            console.error('Error fetching todos:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Create a new todo with optimistic update
     */
    const createTodo = useCallback(
        async (input: CreateTodoInput): Promise<void> => {
            const tempId = `temp-${Date.now()}`;
            const tempTodo: Todo = {
                id: tempId,
                text: input.text,
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            // Optimistic update
            setTodos((prev) => [tempTodo, ...prev]);
            setError(null);

            try {
                const { todo } = await todosApi.create(input);
                // Replace temp todo with real todo
                setTodos((prev) => prev.map((t) => (t.id === tempId ? todo : t)));
            } catch (err) {
                // Rollback on error
                setTodos((prev) => prev.filter((t) => t.id !== tempId));
                const errorMessage =
                    err instanceof ApiError ? err.message : 'Failed to create todo';
                setError(errorMessage);
                throw err;
            }
        },
        []
    );

    /**
     * Update a todo with optimistic update
     */
    const updateTodo = useCallback(
        async (id: string, input: UpdateTodoInput): Promise<void> => {
            const original = todos.find((t) => t.id === id);
            if (!original) return;

            // Optimistic update
            setTodos((prev) =>
                prev.map((t) =>
                    t.id === id
                        ? {
                            ...t,
                            ...input,
                            updatedAt: new Date().toISOString(),
                        }
                        : t
                )
            );
            setError(null);

            try {
                const { todo } = await todosApi.update(id, input);
                // Update with server response
                setTodos((prev) => prev.map((t) => (t.id === id ? todo : t)));
            } catch (err) {
                // Rollback on error
                setTodos((prev) => prev.map((t) => (t.id === id ? original : t)));
                const errorMessage =
                    err instanceof ApiError ? err.message : 'Failed to update todo';
                setError(errorMessage);
                throw err;
            }
        },
        [todos]
    );

    /**
     * Delete a todo with optimistic update
     */
    const deleteTodo = useCallback(
        async (id: string): Promise<void> => {
            const original = todos.find((t) => t.id === id);
            if (!original) return;

            // Optimistic update
            setTodos((prev) => prev.filter((t) => t.id !== id));
            setError(null);

            try {
                await todosApi.delete(id);
            } catch (err) {
                // Rollback on error - re-insert at original position
                setTodos((prev) => {
                    const newTodos = [...prev, original];
                    return newTodos.sort(
                        (a, b) =>
                            new Date(b.createdAt).getTime() -
                            new Date(a.createdAt).getTime()
                    );
                });
                const errorMessage =
                    err instanceof ApiError ? err.message : 'Failed to delete todo';
                setError(errorMessage);
                throw err;
            }
        },
        [todos]
    );

    /**
     * Toggle todo completion status
     */
    const toggleTodo = useCallback(
        async (id: string): Promise<void> => {
            const todo = todos.find((t) => t.id === id);
            if (!todo) return;

            await updateTodo(id, { completed: !todo.completed });
        },
        [todos, updateTodo]
    );

    /**
     * Clear error message
     */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    // Fetch todos on mount
    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    return {
        todos,
        isLoading,
        error,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
        refetch: fetchTodos,
        clearError,
    };
}
