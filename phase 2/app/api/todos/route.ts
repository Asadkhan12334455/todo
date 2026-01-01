/**
 * API Routes: /api/todos
 * Handles GET (list all todos) and POST (create todo) requests
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    CreateTodoInputSchema,
    TodosResponseSchema,
    TodoResponseSchema,
} from '@/lib/api/schemas';
import * as todoStore from '@/lib/store/todos';

/**
 * GET /api/todos
 * Retrieve all todos
 */
export async function GET() {
    try {
        const todos = todoStore.getAllTodos();

        const response = TodosResponseSchema.parse({ todos });

        return NextResponse.json(response, { status: 200 });
    } catch (error) {
        console.error('Error fetching todos:', error);

        return NextResponse.json(
            {
                error: {
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to retrieve todos',
                },
            },
            { status: 500 }
        );
    }
}

/**
 * POST /api/todos
 * Create a new todo
 */
export async function POST(request: NextRequest) {
    try {
        // Parse request body
        const body = await request.json();

        // Validate input
        const input = CreateTodoInputSchema.parse(body);

        // Create todo
        const todo = todoStore.createTodo(input);

        // Validate response
        const response = TodoResponseSchema.parse({ todo });

        return NextResponse.json(response, { status: 201 });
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
        console.error('Error creating todo:', error);

        return NextResponse.json(
            {
                error: {
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Failed to create todo',
                },
            },
            { status: 500 }
        );
    }
}
