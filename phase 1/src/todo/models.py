from dataclasses import dataclass
from datetime import datetime
from typing import Literal

@dataclass
class TodoItem:
    """
    Represents a single Todo task.
    
    Attributes:
        id: Unique identifier
        title: Task description
        status: Current state ('pending' or 'completed')
        created_at: Timestamp of creation
        updated_at: Timestamp of last update
    """
    id: int
    title: str
    status: Literal["pending", "completed"] = "pending"
    created_at: datetime = datetime.now()
    updated_at: datetime = datetime.now()
