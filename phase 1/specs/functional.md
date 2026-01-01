# Functional Specification (Enhanced)

## 1. Todo Feature Behaviors
### Add Task
- **Input**: Task description (string).
- **Validation**: Description cannot be empty or just whitespace.
- **Output**: Confirmation message with the new Task ID.

### List Tasks
- **Input**: None.
- **Behavior**: Displays all tasks.
- **Output**: Table with ID, Status ([x] or [ ]), Description.

### Update Task
- **Input**: Task ID, New Description.
- **Output**: Confirmation.

### Delete Task
- **Input**: Task ID.
- **Output**: Confirmation.

### Toggle Status (Complete/Incomplete)
- **Input**: Task ID.
- **Behavior**: If pending -> complete. If completed -> pending.
- **Output**: "Task X marked as [completed/pending]".

### Search Tasks
- **Input**: Search query (string).
- **Behavior**: Case-insensitive substring match on Description.
- **Output**: List of matching tasks.

### View Statistics
- **Input**: None.
- **Output**: 
    - Total Tasks: N
    - Completed: N
    - Pending: N

## 2. User Flows
1. **Menu**: 1. Add, 2. List, 3. Update, 4. Toggle, 5. Delete, 6. Search, 7. Stats, 8. Exit.
2. **Search**: Select 6 -> Enter "buy" -> See tasks containing "buy".
3. **Stats**: Select 7 -> See report.

## 3. System Behavior
- Same as previous (Loop, No persistence).

## 4. Error Handling
- Same as previous.
