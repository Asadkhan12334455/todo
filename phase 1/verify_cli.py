import sys
import os
import io
from contextlib import redirect_stdout
from unittest.mock import patch, MagicMock

# Add src to path
sys.path.append(os.getcwd())

from src.todo.storage import TodoStorage
from src.todo.cli import TodoCLI

def test_cli_flow():
    print("Testing CLI Flow...")
    storage = TodoStorage()
    cli = TodoCLI(storage)

    # Simulation: 
    # 1. Add Task "Do Homework"
    # 2. List Tasks
    # 3. Exit
    inputs = [
        "1",            # Add Task
        "Do Homework",  # Description
        "2",            # List Tasks
        "6"             # Exit
    ]

    with patch('builtins.input', side_effect=inputs):
        f = io.StringIO()
        with redirect_stdout(f):
            try:
                cli.run()
            except SystemExit:
                pass
        
        output = f.getvalue()

    # Assertions
    if "Task added successfully" not in output:
        print("FAIL: Task creation confirmation missing")
        sys.exit(1)
    
    if "Do Homework" not in output:
        print("FAIL: Task description missing in list")
        sys.exit(1)

    if "[ ]" not in output:
        print("FAIL: Task status missing in list")
        sys.exit(1)

    print("CLI Tests Passed!")

if __name__ == "__main__":
    test_cli_flow()
