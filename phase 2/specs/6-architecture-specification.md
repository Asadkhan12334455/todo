# Architecture Specification: Todo Application

**Version:** 1.0  
**Last Updated:** 2025-12-30  
**Status:** Draft - Awaiting Approval

---

## 1. Architecture Overview

### 1.1 Architecture Style

- **Pattern:** Monolithic Next.js application
- **Paradigm:** Component-based, functional programming
- **State:** Local state with React hooks
- **API:** RESTful API routes

### 1.2 Design Principles

1. **Separation of Concerns:** Clear boundaries between UI, logic, and data
2. **Single Responsibility:** Each module has one clear purpose
3. **DRY:** Reusable components and utilities
4. **KISS:** Simple, straightforward implementations
5. **AI-Native:** Code optimized for AI comprehension

---

## 2. Folder Structure

```
project2/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── api/                  # API routes
│   │   │   └── todos/
│   │   │       ├── route.ts      # GET, POST /api/todos
│   │   │       └── [id]/
│   │   │           └── route.ts  # PATCH, DELETE /api/todos/:id
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles
│   │
│   ├── components/               # React components
│   │   ├── TodoList.tsx          # Todo list container
│   │   ├── TodoItem.tsx          # Individual todo item
│   │   ├── TodoInput.tsx         # Todo creation input
│   │   ├── TodoFilter.tsx        # Filter buttons
│   │   └── ui/                   # Reusable UI components
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       └── Checkbox.tsx
│   │
│   ├── lib/                      # Business logic & utilities
│   │   ├── api/                  # API client
│   │   │   ├── client.ts         # API client functions
│   │   │   └── schemas.ts        # Zod schemas
│   │   ├── hooks/                # Custom React hooks
│   │   │   ├── useTodos.ts
│   │   │   ├── useFilter.ts
│   │   │   └── useEditTodo.ts
│   │   ├── store/                # Data storage (in-memory)
│   │   │   └── todos.ts
│   │   └── utils/                # Utility functions
│   │       ├── validation.ts
│   │       └── formatting.ts
│   │
│   └── types/                    # TypeScript types
│       └── index.ts              # Shared types
│
├── specs/                        # Specifications (this folder)
├── .env.local                    # Environment variables
├── .env.example                  # Example env file
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
└── README.md                     # Project documentation
```

---

## 3. Layer Architecture

### 3.1 Presentation Layer (UI)

**Responsibility:** User interface and interaction

**Components:**
- `app/page.tsx` - Main application page
- `components/` - React components
- `app/globals.css` - Styling

**Rules:**
- No direct API calls (use hooks)
- No business logic (delegate to hooks/utils)
- Pure presentation logic only

### 3.2 Application Layer (Logic)

**Responsibility:** Business logic and state management

**Components:**
- `lib/hooks/` - Custom React hooks
- `lib/utils/` - Utility functions

**Rules:**
- Stateless utility functions
- Reusable across components
- No direct DOM manipulation

### 3.3 API Layer (Routes)

**Responsibility:** HTTP endpoints and request handling

**Components:**
- `app/api/todos/route.ts` - Collection endpoints
- `app/api/todos/[id]/route.ts` - Item endpoints

**Rules:**
- Validate all inputs with Zod
- Return consistent error format
- No business logic (use lib/)

### 3.4 Data Layer (Storage)

**Responsibility:** Data persistence and retrieval

**Components:**
- `lib/store/todos.ts` - In-memory storage

**Rules:**
- Abstracted storage interface
- Easy to swap implementations
- Synchronous operations (for now)

---

## 4. Component Architecture

### 4.1 Component Hierarchy

```
App (page.tsx)
├── TodoInput
│   └── Input (ui)
├── TodoFilter
│   └── Button (ui)
└── TodoList
    └── TodoItem (multiple)
        ├── Checkbox (ui)
        ├── Input (ui)
        └── Button (ui)
```

### 4.2 Component Patterns

**Container Components:**
- Manage state
- Handle business logic
- Pass data to presentational components

**Presentational Components:**
- Receive props
- Render UI
- Emit events

**Example:**

```typescript
// Container
function TodoList() {
  const { todos, updateTodo, deleteTodo } = useTodos();
  return (
    <div>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id}
          todo={todo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}

// Presentational
function TodoItem({ todo, onUpdate, onDelete }: Props) {
  return (
    <div>
      <Checkbox 
        checked={todo.completed}
        onChange={(checked) => onUpdate(todo.id, { completed: checked })}
      />
      <span>{todo.text}</span>
      <Button onClick={() => onDelete(todo.id)}>Delete</Button>
    </div>
  );
}
```

---

## 5. Data Flow

### 5.1 Unidirectional Data Flow

```
User Action → Event Handler → Hook → API Client → API Route → Store → Response → Hook → State Update → Re-render
```

### 5.2 Example: Create Todo

```
1. User types text and presses Enter
2. TodoInput calls onSubmit prop
3. App component's createTodo function called
4. useTodos hook creates optimistic todo
5. State updated, UI re-renders with new todo
6. API client sends POST request
7. API route validates and stores todo
8. Response returns with server todo
9. Hook replaces temp todo with server todo
10. State updated, UI re-renders with final todo
```

---

## 6. API Route Architecture

### 6.1 Route Handler Pattern

```typescript
// app/api/todos/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { TodoSchema, CreateTodoInputSchema } from '@/lib/api/schemas';
import * as todoStore from '@/lib/store/todos';

export async function GET() {
  try {
    const todos = todoStore.getAllTodos();
    return NextResponse.json({ todos });
  } catch (error) {
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to retrieve todos' } },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = CreateTodoInputSchema.parse(body);
    const todo = todoStore.createTodo(input);
    return NextResponse.json({ todo }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input data',
            details: error.errors.map(e => ({
              field: e.path.join('.'),
              message: e.message,
            })),
          },
        },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: { code: 'INTERNAL_SERVER_ERROR', message: 'Failed to create todo' } },
      { status: 500 }
    );
  }
}
```

---

## 7. State Management

### 7.1 State Location

| State Type | Location | Persistence |
|------------|----------|-------------|
| Todos data | useTodos hook | API/Memory |
| Filter selection | useFilter hook | Session |
| Editing state | useEditTodo hook | Component |
| Form input | Component state | Component |
| Loading state | Component state | Component |
| Error state | Component state | Component |

### 7.2 State Synchronization

- **Single Source of Truth:** API/Store is authoritative
- **Optimistic Updates:** UI updates immediately, rollback on error
- **No Caching:** Always fetch fresh data (can add later)

---

## 8. Error Handling Architecture

### 8.1 Error Propagation

```
Error Source → Catch → Transform → Display
```

### 8.2 Error Handling Layers

**API Layer:**
- Catch all errors
- Transform to standard format
- Return appropriate HTTP status

**Hook Layer:**
- Catch API errors
- Rollback optimistic updates
- Throw to component

**Component Layer:**
- Catch hook errors
- Display user-friendly message
- Provide recovery action

---

## 9. Validation Architecture

### 9.1 Validation Layers

1. **Client-Side (Form):** Immediate feedback
2. **Client-Side (API Client):** Pre-flight validation
3. **Server-Side (API Route):** Security validation

### 9.2 Validation Flow

```
User Input → Form Validation → API Client Validation → API Route Validation → Store
     ↓ (invalid)         ↓ (invalid)              ↓ (invalid)
  Show Error        Throw Error              Return 400
```

---

## 10. Security Architecture

### 10.1 Input Sanitization

- All inputs validated with Zod
- XSS prevention via React auto-escaping
- No eval() or innerHTML usage

### 10.2 API Security

- Rate limiting (100 req/min)
- Request size limits (10KB)
- Timeout enforcement (10s)

---

## 11. Performance Architecture

### 11.1 Optimization Strategies

- **Code Splitting:** Automatic with Next.js
- **Lazy Loading:** Dynamic imports for heavy components
- **Memoization:** useMemo, useCallback, React.memo
- **Virtual Scrolling:** For large lists (>100 items)

### 11.2 Bundle Optimization

- Tree shaking enabled
- Minification in production
- Gzip compression
- Source maps for debugging

---

## 12. Testing Architecture

### 12.1 Testing Pyramid

```
        E2E Tests (Few)
       /              \
  Integration Tests (Some)
 /                        \
Unit Tests (Many)
```

### 12.2 Test Organization

```
src/
├── components/
│   ├── TodoItem.tsx
│   └── TodoItem.test.tsx
├── lib/
│   ├── hooks/
│   │   ├── useTodos.ts
│   │   └── useTodos.test.ts
│   └── utils/
│       ├── validation.ts
│       └── validation.test.ts
└── app/
    └── api/
        └── todos/
            ├── route.ts
            └── route.test.ts
```

---

## 13. Deployment Architecture

### 13.1 Build Process

```
Source Code → TypeScript Compile → Next.js Build → Optimize → Deploy
```

### 13.2 Environment Configuration

- Development: `.env.local`
- Production: Vercel environment variables
- Validation on startup

---

**Approval Status:** ⏳ Pending
