# Command: add_task
Description: Adds a new task to the in-memory storage.
CLI_Mapping: Option 1
Input: "Task Description" (String)
Action: `storage.add_task(description)`

# Command: list_tasks
Description: Displays all tasks formatted in a table.
CLI_Mapping: Option 2
Input: None
Action: `storage.list_tasks()`

# Command: update_task
Description: Modifies an existing task's description.
CLI_Mapping: Option 3
Input: "Task ID" (Int), "New Description" (String)
Action: `storage.update_task(id, description)`

# Command: toggle_status
Description: Toggles a task between 'pending' and 'completed'.
CLI_Mapping: Option 4
Input: "Task ID" (Int)
Action: `storage.toggle_status(id)`

# Command: delete_task
Description: Permanently removes a task.
CLI_Mapping: Option 5
Input: "Task ID" (Int)
Action: `storage.delete_task(id)`

# Command: search_tasks
Description: Finds tasks matching a keyword.
CLI_Mapping: Option 6
Input: "Query" (String)
Action: `storage.search_tasks(query)`

# Command: view_stats
Description: Shows counts of total, completed, and pending tasks.
CLI_Mapping: Option 7
Input: None
Action: `storage.get_stats()`
