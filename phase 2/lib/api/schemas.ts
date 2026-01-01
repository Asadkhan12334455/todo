/**
 * Zod Schemas for Todo Application
 * These schemas provide runtime validation for all API inputs and outputs
 * TypeScript types are inferred from these schemas to ensure type safety
 */

import { z } from 'zod';

/**
 * Todo Entity Schema
 * Represents a single todo item with all required fields
 */
export const TodoSchema = z.object({
    id: z.string().uuid('Invalid todo ID format'),
    text: z
        .string()
        .min(1, 'Todo text cannot be empty')
        .max(500, 'Todo text must be less than 500 characters')
        .trim(),
    completed: z.boolean(),
    createdAt: z.string().datetime('Invalid date format'),
    updatedAt: z.string().datetime('Invalid date format'),
});

/**
 * Create Todo Input Schema
 * Validates input when creating a new todo
 */
export const CreateTodoInputSchema = z.object({
    text: z
        .string()
        .min(1, 'Todo text cannot be empty')
        .max(500, 'Todo text must be less than 500 characters')
        .trim()
        .refine((val) => val.length > 0, {
            message: 'Todo text cannot be only whitespace',
        }),
});

/**
 * Update Todo Input Schema
 * Validates input when updating an existing todo
 * At least one field must be provided
 */
export const UpdateTodoInputSchema = z
    .object({
        text: z
            .string()
            .min(1, 'Todo text cannot be empty')
            .max(500, 'Todo text must be less than 500 characters')
            .trim()
            .optional(),
        completed: z.boolean().optional(),
    })
    .refine((data) => data.text !== undefined || data.completed !== undefined, {
        message: 'At least one field (text or completed) must be provided',
    });

/**
 * Error Response Schema
 * Standardized error response format for all API endpoints
 */
export const ErrorResponseSchema = z.object({
    error: z.object({
        code: z.string(),
        message: z.string(),
        details: z
            .array(
                z.object({
                    field: z.string().optional(),
                    message: z.string(),
                })
            )
            .optional(),
    }),
});

/**
 * Todos Response Schema
 * Response format for GET /api/todos
 */
export const TodosResponseSchema = z.object({
    todos: z.array(TodoSchema),
});

/**
 * Todo Response Schema
 * Response format for POST /api/todos and PATCH /api/todos/:id
 */
export const TodoResponseSchema = z.object({
    todo: TodoSchema,
});
