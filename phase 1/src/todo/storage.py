from datetime import datetime
from typing import List, Dict, Optional
from src.todo.models import TodoItem

class TaskNotFoundError(Exception):
    """Raised when an operation is performed on a non-existent task ID."""
    pass

class TodoStorage:
    """
    In-memory storage handler for TodoItems.
    Implements a simple localized repository pattern.
    """
    def __init__(self):
        self._todos: Dict[int, TodoItem] = {}
        self._next_id: int = 1

    def add_task(self, title: str) -> TodoItem:
        """Adds a new task with the given title."""
        if not title or not title.strip():
            raise ValueError("Task description cannot be empty.")
            
        task = TodoItem(
            id=self._next_id,
            title=title.strip(),
            created_at=datetime.now(),
            updated_at=datetime.now()
        )
        self._todos[self._next_id] = task
        self._next_id += 1
        return task

    def list_tasks(self) -> List[TodoItem]:
        """Returns all tasks as a list."""
        return list(self._todos.values())

    def get_task(self, task_id: int) -> TodoItem:
        """Retrieves a single task by ID. Raises TaskNotFoundError if missing."""
        if task_id not in self._todos:
            raise TaskNotFoundError(f"Task with ID {task_id} not found.")
        return self._todos[task_id]

    def update_task(self, task_id: int, new_title: str) -> TodoItem:
        """Updates the title of a task."""
        if not new_title or not new_title.strip():
            raise ValueError("Task description cannot be empty.")
        
        task = self.get_task(task_id)
        task.title = new_title.strip()
        task.updated_at = datetime.now()
        return task

    def complete_task(self, task_id: int) -> TodoItem:
        """Marks a task as completed."""
        task = self.get_task(task_id)
        task.status = "completed"
        task.updated_at = datetime.now()
        return task

    def delete_task(self, task_id: int) -> None:
        """Removes a task from storage."""
        if task_id not in self._todos:
            raise TaskNotFoundError(f"Task with ID {task_id} not found.")
        del self._todos[task_id]

    def search_tasks(self, query: str) -> List[TodoItem]:
        """Searches for tasks containing the query string (case-insensitive)."""
        if not query:
            return []
        query = query.lower()
        return [
            task for task in self._todos.values() 
            if query in task.title.lower()
        ]

    def get_stats(self) -> Dict[str, int]:
        """Returns statistics about the tasks."""
        total = len(self._todos)
        completed = sum(1 for t in self._todos.values() if t.status == "completed")
        pending = total - completed
        return {
            "total": total,
            "completed": completed,
            "pending": pending
        }

    def toggle_status(self, task_id: int) -> TodoItem:
        """Toggles the status of a task between 'pending' and 'completed'."""
        task = self.get_task(task_id)
        if task.status == "pending":
            task.status = "completed"
        else:
            task.status = "pending"
        task.updated_at = datetime.now()
        return task
