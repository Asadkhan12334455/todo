/**
 * Core TypeScript types for the Todo application
 * These types are inferred from Zod schemas to ensure runtime and compile-time type safety
 */

import { z } from 'zod';
import {
    TodoSchema,
    CreateTodoInputSchema,
    UpdateTodoInputSchema,
    ErrorResponseSchema,
} from '@/lib/api/schemas';

// Core Todo type
export type Todo = z.infer<typeof TodoSchema>;

// API Input types
export type CreateTodoInput = z.infer<typeof CreateTodoInputSchema>;
export type UpdateTodoInput = z.infer<typeof UpdateTodoInputSchema>;

// API Response types
export type TodosResponse = {
    todos: Todo[];
};

export type TodoResponse = {
    todo: Todo;
};

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

// Filter types
export type FilterType = 'all' | 'active' | 'completed';

// UI State types
export interface TodosState {
    todos: Todo[];
    isLoading: boolean;
    error: string | null;
}

export interface FilterState {
    filter: FilterType;
    filteredTodos: Todo[];
    counts: {
        all: number;
        active: number;
        completed: number;
    };
}

export interface EditState {
    editingId: string | null;
    editingText: string;
}
