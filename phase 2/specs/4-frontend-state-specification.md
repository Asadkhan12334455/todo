# Frontend State Specification: Todo Application

**Version:** 1.0  
**Last Updated:** 2025-12-30  
**Status:** Draft - Awaiting Approval

---

## 1. Overview

This document defines the frontend state management architecture using React hooks and local state.

---

## 2. State Architecture

### 2.1 State Management Strategy

- **Local Component State:** React `useState` for UI state
- **Server State:** React hooks for API data
- **No Global State Library:** Keep it simple (no Redux, Zustand, etc.)
- **Optimistic Updates:** Immediate UI feedback with rollback on error

---

## 3. Core State Types

### 3.1 Todo State

```typescript
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

type FilterType = 'all' | 'active' | 'completed';

interface TodosState {
  todos: Todo[];
  filter: FilterType;
  isLoading: boolean;
  error: string | null;
}
```

### 3.2 UI State

```typescript
interface UIState {
  editingId: string | null;
  editingText: string;
  newTodoText: string;
  isSubmitting: boolean;
}
```

---

## 4. Custom Hooks

### 4.1 useTodos Hook

Main hook for managing todos.

```typescript
function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      setIsLoading(true);
      const { todos } = await todosApi.getAll();
      setTodos(todos);
      setError(null);
    } catch (err) {
      setError('Failed to load todos');
    } finally {
      setIsLoading(false);
    }
  }

  async function createTodo(text: string) {
    const tempId = `temp-${Date.now()}`;
    const tempTodo: Todo = {
      id: tempId,
      text,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Optimistic update
    setTodos(prev => [tempTodo, ...prev]);

    try {
      const { todo } = await todosApi.create({ text });
      setTodos(prev => prev.map(t => t.id === tempId ? todo : t));
    } catch (err) {
      setTodos(prev => prev.filter(t => t.id !== tempId));
      throw err;
    }
  }

  async function updateTodo(id: string, updates: Partial<Todo>) {
    const original = todos.find(t => t.id === id);
    if (!original) return;

    // Optimistic update
    setTodos(prev => prev.map(t => 
      t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
    ));

    try {
      const { todo } = await todosApi.update(id, updates);
      setTodos(prev => prev.map(t => t.id === id ? todo : t));
    } catch (err) {
      setTodos(prev => prev.map(t => t.id === id ? original : t));
      throw err;
    }
  }

  async function deleteTodo(id: string) {
    const original = todos.find(t => t.id === id);
    if (!original) return;

    // Optimistic update
    setTodos(prev => prev.filter(t => t.id !== id));

    try {
      await todosApi.delete(id);
    } catch (err) {
      setTodos(prev => [...prev, original].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
      throw err;
    }
  }

  return {
    todos,
    isLoading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
}
```

### 4.2 useFilter Hook

Manages filter state and filtered todos.

```typescript
function useFilter(todos: Todo[]) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(t => !t.completed);
      case 'completed':
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const counts = useMemo(() => ({
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  return {
    filter,
    setFilter,
    filteredTodos,
    counts,
  };
}
```

### 4.3 useEditTodo Hook

Manages inline editing state.

```typescript
function useEditTodo() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  function startEditing(todo: Todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingText('');
  }

  function isEditing(id: string) {
    return editingId === id;
  }

  return {
    editingId,
    editingText,
    setEditingText,
    startEditing,
    cancelEditing,
    isEditing,
  };
}
```

---

## 5. Component State Structure

### 5.1 App Component

```typescript
function App() {
  const {
    todos,
    isLoading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();

  const {
    filter,
    setFilter,
    filteredTodos,
    counts,
  } = useFilter(todos);

  const {
    editingId,
    editingText,
    setEditingText,
    startEditing,
    cancelEditing,
    isEditing,
  } = useEditTodo();

  // Component logic...
}
```

### 5.2 TodoInput Component

```typescript
function TodoInput({ onSubmit }: { onSubmit: (text: string) => Promise<void> }) {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Todo text cannot be empty');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit(text);
      setText('');
    } catch (err) {
      setError('Failed to create todo');
    } finally {
      setIsSubmitting(false);
    }
  }

  return { text, setText, isSubmitting, error, handleSubmit };
}
```

---

## 6. State Flow Diagrams

### 6.1 Create Todo Flow

```
User Input → Validate → Optimistic Update → API Call → Success/Rollback
```

### 6.2 Update Todo Flow

```
User Edit → Optimistic Update → API Call → Success/Rollback
```

### 6.3 Filter Flow

```
User Click Filter → Update Filter State → Recompute Filtered Todos → Re-render
```

---

## 7. Error Handling

### 7.1 Error State Management

```typescript
interface ErrorState {
  message: string;
  type: 'validation' | 'network' | 'server';
  field?: string;
}

function useErrorHandler() {
  const [error, setError] = useState<ErrorState | null>(null);

  function handleError(err: unknown) {
    if (err instanceof ApiError) {
      setError({
        message: err.message,
        type: err.code === 'VALIDATION_ERROR' ? 'validation' : 'server',
      });
    } else {
      setError({
        message: 'An unexpected error occurred',
        type: 'network',
      });
    }
  }

  function clearError() {
    setError(null);
  }

  return { error, handleError, clearError };
}
```

---

## 8. Performance Optimizations

### 8.1 Memoization

- Use `useMemo` for filtered todos
- Use `useMemo` for todo counts
- Use `useCallback` for event handlers passed to children

### 8.2 Component Optimization

```typescript
const TodoItem = memo(function TodoItem({ todo, onUpdate, onDelete }: Props) {
  // Component implementation
});
```

---

## 9. Local Storage (Optional Enhancement)

```typescript
function usePersistentTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return [todos, setTodos] as const;
}
```

---

**Approval Status:** ⏳ Pending
