/**
 * API Client for Todo Application
 * Provides type-safe functions for interacting with the API
 * Includes validation and error handling
 */

import { z } from 'zod';
import {
    CreateTodoInputSchema,
    UpdateTodoInputSchema,
    TodosResponseSchema,
    TodoResponseSchema,
    ErrorResponseSchema,
} from './schemas';
import type {
    CreateTodoInput,
    UpdateTodoInput,
    TodosResponse,
    TodoResponse,
} from '@/types';

/**
 * Custom API Error class
 */
export class ApiError extends Error {
    constructor(
        public code: string,
        message: string,
        public details?: Array<{ field?: string; message: string }>
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

/**
 * Get API base URL from environment or default to /api
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

/**
 * Handle API response and validate with Zod schema
 */
async function handleResponse<T>(
    response: Response,
    schema: z.ZodSchema<T>
): Promise<T> {
    // Handle error responses
    if (!response.ok) {
        const errorData = await response.json();
        const error = ErrorResponseSchema.parse(errorData);
        throw new ApiError(
            error.error.code,
            error.error.message,
            error.error.details
        );
    }

    // Handle 204 No Content
    if (response.status === 204) {
        return undefined as T;
    }

    // Parse and validate response
    const data = await response.json();
    return schema.parse(data);
}

/**
 * API Client
 */
export const todosApi = {
    /**
     * Get all todos
     */
    async getAll(): Promise<TodosResponse> {
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        return handleResponse(response, TodosResponseSchema);
    },

    /**
     * Create a new todo
     */
    async create(input: CreateTodoInput): Promise<TodoResponse> {
        // Validate input before sending
        const validated = CreateTodoInputSchema.parse(input);

        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validated),
        });

        return handleResponse(response, TodoResponseSchema);
    },

    /**
     * Update an existing todo
     */
    async update(id: string, input: UpdateTodoInput): Promise<TodoResponse> {
        // Validate input before sending
        const validated = UpdateTodoInputSchema.parse(input);

        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validated),
        });

        return handleResponse(response, TodoResponseSchema);
    },

    /**
     * Delete a todo
     */
    async delete(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        return handleResponse(response, z.void());
    },
};
