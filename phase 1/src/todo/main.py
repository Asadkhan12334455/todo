from src.todo.storage import TodoStorage
from src.todo.cli import TodoCLI

def main():
    """
    Entry point for the application.
    Initializes storage and starts the CLI.
    """
    storage = TodoStorage()
    cli = TodoCLI(storage)
    cli.run()

if __name__ == "__main__":
    main()
