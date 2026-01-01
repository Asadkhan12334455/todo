import sys
from src.todo.storage import TodoStorage, TaskNotFoundError

class TodoCLI:
    """
    Handles all user interaction for the Todo Application.
    """
    def __init__(self, storage: TodoStorage):
        self.storage = storage

    def print_menu(self):
        print("\n--- Todo App Menu ---")
        print("1. Add Task")
        print("2. List Tasks")
        print("3. Update Task")
        print("4. Toggle Status")
        print("5. Delete Task")
        print("6. Search Tasks")
        print("7. View Stats")
        print("8. Exit")
        print("---------------------")

    def _get_input(self, prompt: str) -> str:
        try:
            return input(prompt).strip()
        except (EOFError, KeyboardInterrupt):
            print("\nExiting...")
            sys.exit(0)

    def _get_id(self, prompt: str = "Enter Task ID: ") -> int:
        while True:
            val = self._get_input(prompt)
            if val.isdigit():
                return int(val)
            print("Error: Invalid ID. Please enter a number.")

    def run(self):
        print("Welcome to In-Memory Python Console Todo App!")
        
        while True:
            self.print_menu()
            choice = self._get_input("Choose an option (1-8): ")

            try:
                if choice == '1':
                    self.handle_add()
                elif choice == '2':
                    self.handle_list()
                elif choice == '3':
                    self.handle_update()
                elif choice == '4':
                    self.handle_toggle()
                elif choice == '5':
                    self.handle_delete()
                elif choice == '6':
                    self.handle_search()
                elif choice == '7':
                    self.handle_stats()
                elif choice == '8':
                    print("Goodbye!")
                    break
                else:
                    print("Invalid choice, please select 1-8.")
            except ValueError as e:
                print(f"Error: {e}")
            except TaskNotFoundError as e:
                print(f"Error: {e}")
            except Exception as e:
                print(f"An unexpected error occurred: {e}")

    def handle_add(self):
        desc = self._get_input("Enter task description: ")
        task = self.storage.add_task(desc)
        print(f"Task added successfully! ID: {task.id}")

    def handle_list(self, tasks=None):
        if tasks is None:
            tasks = self.storage.list_tasks()
        
        if not tasks:
            print("\nNo tasks found.")
            return

        print("\nID\tStatus\t\tDescription")
        print("-" * 40)
        for t in tasks:
            status = "[x]" if t.status == "completed" else "[ ]"
            print(f"{t.id}\t{status}\t\t{t.title}")

    def handle_update(self):
        self.handle_list()
        tid = self._get_id("Enter Task ID to update: ")
        new_desc = self._get_input("Enter new description: ")
        self.storage.update_task(tid, new_desc)
        print(f"Task {tid} updated successfully.")

    def handle_toggle(self):
        self.handle_list()
        tid = self._get_id("Enter Task ID to toggle: ")
        task = self.storage.toggle_status(tid)
        status_str = "completed" if task.status == "completed" else "pending"
        print(f"Task {tid} marked as {status_str}.")
        
    def handle_complete(self):
        # Deprecated in favor of toggle, but keeping for compatibility if needed or removed
        self.handle_toggle()

    def handle_delete(self):
        self.handle_list()
        tid = self._get_id("Enter Task ID to delete: ")
        self.storage.delete_task(tid)
        print(f"Task {tid} deleted successfully.")

    def handle_search(self):
        query = self._get_input("Enter search term: ")
        results = self.storage.search_tasks(query)
        if results:
            print(f"\nFound {len(results)} matches:")
            self.handle_list(results)
        else:
            print("No matching tasks found.")

    def handle_stats(self):
        stats = self.storage.get_stats()
        print("\n--- Statistics ---")
        print(f"Total Tasks: {stats['total']}")
        print(f"Completed:   {stats['completed']}")
        print(f"Pending:     {stats['pending']}")
