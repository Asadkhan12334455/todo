/**
 * API Routes: /api/todos/[id]
 * Handles PATCH (update todo) and DELETE (delete todo) requests
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { UpdateTodoInputSchema, TodoResponseSchema } from '@/lib/api/schemas';
import * as todoStore from '@/lib/store/todos';

/**
 * PATCH /api/todos/:id
 * Update an existing todo
 */
export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        // Validate UUID format
        if (!isValidUUID(id)) {
            return NextResponse.json(
                {
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Invalid todo ID format',
                    },
                },
                { status: 400 }
            );
        }

        // Parse request body
        const body = await request.json();

        // Validate input
        const input = UpdateTodoInputSchema.parse(body);

        // Update todo
        const todo = todoStore.updateTodo(id, input);

        // Handle not found
        if (!todo) {
            return NextResponse.json(
                {
                    error: {
                        code: 'NOT_FOUND',
                        message: 'Todo not found',
                    },
                },
                { status: 404 }
            );
        }

        // Validate response
        const response = TodoResponseSchema.parse({ todo });

        return NextResponse.json(response, { status: 200 });
    } catch (error) {
        // Handle validation errors
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                {
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Invalid input data',
                        details: error.errors.map((e) => ({
                            field: e.path.join('.'),
                            message: e.message,
                        })),
                    },
                },
                { status: 400 }
            );
        }

        // Handle JSON parsing errors
        if (error instanceof SyntaxError) {
            return NextResponse.json(
                {
                    error: {
                        code: 'MALFORMED_REQUEST',
                        message: 'Invalid JSON in request body',
                    },
                },
                { status: 400 }
            );
        }

        // Handle unexpected errors
        console.error('Error updating todo:', error);

        return NextResponse.json(
            {
                error: {
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to update todo',
                },
            },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/todos/:id
 * Delete a todo
 */
export async function DELETE(
    _request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        // Validate UUID format
        if (!isValidUUID(id)) {
            return NextResponse.json(
                {
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Invalid todo ID format',
                    },
                },
                { status: 400 }
            );
        }

        // Delete todo
        const deleted = todoStore.deleteTodo(id);

        // Handle not found
        if (!deleted) {
            return NextResponse.json(
                {
                    error: {
                        code: 'NOT_FOUND',
                        message: 'Todo not found',
                    },
                },
                { status: 404 }
            );
        }

        // Return 204 No Content on success
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        // Handle unexpected errors
        console.error('Error deleting todo:', error);

        return NextResponse.json(
            {
                error: {
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to delete todo',
                },
            },
            { status: 500 }
        );
    }
}

/**
 * Validate UUID format
 * @param id - String to validate
 * @returns true if valid UUID, false otherwise
 */
function isValidUUID(id: string): boolean {
    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(id);
}
