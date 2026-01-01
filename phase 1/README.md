# In-Memory Python Console Todo App (Phase I)

This project allows users to manage tasks directly from the console, complying with Phase I strict requirements and Claude Code Standards.

## 📂 Project Structure
```
IN-MEMORY-PYTHON-CONSOLE-APP/
├── .claude/             # 🧠 Agent Instructions
├── agents/              # 🤖 Agent Definitions (TodoArchitect)
├── commands/            # ⚡ CLI Command Mappings
├── history/             # 📜 Execution Logs
├── skills/              # 🛠️ Skill Definitions (Spec-Driven Dev)
├── specs/               # 📝 Design Specifications
├── src/
│   └── todo/           # 🐍 Source Code
│       ├── main.py      # Entry Point
│       ├── cli.py       # Presentation Layer (Console UI)
│       ├── models.py    # Data Layer (TodoItem)
│       └── storage.py   # Logic (Search, Stats, CRUD)
├── README.md            # 📘 This Document
└── pyproject.toml       # ⚙️ Configuration
```

## 🚀 How to Run
Run the application as a module from the project root:

```bash
python -m src.todo.main
```

## ✨ Features
- **CRUD Operations**: Add, List, Update, Delete tasks.
- **Search**: Find tasks by keyword (case-insensitive).
- **Statistics**: View total, completed, and pending counts.
- **Toggle Status**: Mark tasks as complete or incomplete.
- **In-Memory**: Fast, ephemeral storage (resets on exit).

## 🏆 For Judges
- **Spec-Driven**: All features implemented after spec approval.
- **Claude-Native**: Full usage of `agents`, `commands`, `skills`, and `history` folders to demonstrate AI-native workflow.
- **Architecture**: Strict separation of concerns.
