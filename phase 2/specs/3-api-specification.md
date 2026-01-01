# API Specification: Todo Application

**Version:** 1.0  
**Last Updated:** 2025-12-30  
**Status:** Draft - Awaiting Approval

---

## 1. Overview

This document defines the RESTful API specification for the Todo application.

### 1.1 Base URL

```
Development: http://localhost:3000/api
Production: https://{DOMAIN}/api
```

---

## 2. Data Schemas

### 2.1 Todo Schema

```typescript
import { z } from 'zod';

export const TodoSchema = z.object({
  id: z.string().uuid(),
  text: z.string().min(1).max(500).trim(),
  completed: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type Todo = z.infer<typeof TodoSchema>;
```

### 2.2 Create Todo Input

```typescript
export const CreateTodoInputSchema = z.object({
  text: z.string()
    .min(1, 'Todo text cannot be empty')
    .max(500, 'Todo text must be less than 500 characters')
    .trim()
    .refine((val) => val.length > 0, {
      message: 'Todo text cannot be only whitespace',
    }),
});
```

### 2.3 Update Todo Input

```typescript
export const UpdateTodoInputSchema = z.object({
  text: z.string().min(1).max(500).trim().optional(),
  completed: z.boolean().optional(),
}).refine((data) => data.text !== undefined || data.completed !== undefined, {
  message: 'At least one field must be provided',
});
```

### 2.4 Error Response

```typescript
export const ErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.array(z.object({
      field: z.string().optional(),
      message: z.string(),
    })).optional(),
  }),
});
```

---

## 3. Endpoints

### 3.1 GET /api/todos

Retrieve all todos.

**Response (200):**
```json
{
  "todos": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "text": "Complete API specification",
      "completed": false,
      "createdAt": "2025-12-30T15:20:30.000Z",
      "updatedAt": "2025-12-30T15:20:30.000Z"
    }
  ]
}
```

---

### 3.2 POST /api/todos

Create a new todo.

**Request:**
```json
{
  "text": "Implement authentication"
}
```

**Response (201):**
```json
{
  "todo": {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "text": "Implement authentication",
    "completed": false,
    "createdAt": "2025-12-30T16:00:00.000Z",
    "updatedAt": "2025-12-30T16:00:00.000Z"
  }
}
```

**Error (400):**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "text",
        "message": "Todo text cannot be empty"
      }
    ]
  }
}
```

---

### 3.3 PATCH /api/todos/:id

Update an existing todo.

**Request:**
```json
{
  "text": "Updated text",
  "completed": true
}
```

**Response (200):**
```json
{
  "todo": {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "text": "Updated text",
    "completed": true,
    "createdAt": "2025-12-30T16:00:00.000Z",
    "updatedAt": "2025-12-30T16:15:30.000Z"
  }
}
```

**Error (404):**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Todo not found"
  }
}
```

---

### 3.4 DELETE /api/todos/:id

Delete a todo.

**Response (204):** No content

**Error (404):**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Todo not found"
  }
}
```

---

## 4. Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Input validation failed |
| `NOT_FOUND` | 404 | Todo not found |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |

---

## 5. TypeScript Client

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const todosApi = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/todos`);
    const data = await response.json();
    return z.object({ todos: z.array(TodoSchema) }).parse(data);
  },

  async create(input: CreateTodoInput) {
    const validated = CreateTodoInputSchema.parse(input);
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validated),
    });
    const data = await response.json();
    return z.object({ todo: TodoSchema }).parse(data);
  },

  async update(id: string, input: UpdateTodoInput) {
    const validated = UpdateTodoInputSchema.parse(input);
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validated),
    });
    const data = await response.json();
    return z.object({ todo: TodoSchema }).parse(data);
  },

  async delete(id: string) {
    await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
  },
};
```

---

## 6. Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

---

**Approval Status:** ⏳ Pending
