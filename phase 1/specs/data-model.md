# Data Model Specification

## 1. Todo Entity Definition
The core entity is the `TodoItem`.

```python
class TodoItem:
    id: int
    title: str
    status: str  # "pending" | "completed"
    created_at: datetime
    updated_at: datetime
```

## 2. Validation Rules
- **id**: Must be unique positive integer. Auto-incremented.
- **title**: String, max length 200 (optional constraint). Cannot be empty or whitespace only.
- **status**: Must be one of `['pending', 'completed']`. Defaults to `'pending'`.

## 3. Constraints
- IDs are generated sequentially starting from 1.
- In-memory storage means data is lost on exit.
- No relations (e.g. User, Category) for Phase I.

## 4. In-Memory Storage Strategy
- **Structure**: A simple List or Dictionary in the `Storage` class.
  - `Dict[int, TodoItem]`: Keys are IDs for O(1) access.
- **Singleton/Module**: The storage instance will be instantiated once or passed as a dependency.
