# Architecture Specification

## 1. Layered Architecture
We follow a localized 3-tier architecture adapted for a console app.

1.  **Presentation Layer (CLI)**: `cli.py` & `main.py`
    - Handles user input/output.
    - Formats data for display.
    - Calls Service/Logic layer.
2.  **Logic Layer (Service)**: `models.py` (and logic within `storage.py` or separate service)
    - Enforces business rules (validations).
    - Transforms data.
3.  **Data Layer (Storage)**: `storage.py`
    - Holds the raw data in memory.
    - Provides CRUD interface (`add`, `get`, `list`, `delete`, `update`).

## 2. File Responsibilities
- `main.py`: **Entry Point**. Bootstraps the app, initializes storage, starts the CLI loop.
- `cli.py`: **Controller/View**. Contains the `menu()` loop. Prompts `input()`. Prints `print()`. Catches errors and displays them friendly.
- `models.py`: **Domain**. Defines `TodoItem` dataclass.
- `storage.py`: **Repository**. Manages the list/dict of tasks. methods: `add_todo`, `delete_todo`, etc.

## 3. Data Flow
[User Input] -> `cli.py` (Parse cmd) -> `storage.py` (Execute CRUD) -> `TodoItem` (Update) -> `cli.py` (Confirm) -> [Console Output]

Text Diagram:
```
+-------+       +--------+       +---------+
|  CLI  | <---> | Models | <---> | Storage |
+-------+       +--------+       +---------+
    ^                                 |
    |                                 v
[User IO]                       [Memory Dict]
```
