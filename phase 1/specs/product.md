# Product Specification

## 1. Problem Statement
Users need a simple, fast, and reliable way to track tasks without the overhead of complex GUI applications or web logins. They need a tool that runs purely in the console, ensuring zero distraction and high performance.

## 2. Goals & Non-Goals
### Goals
- Build a console-based Todo application.
- All data stored in memory (ephemeral).
- Clean, layered architecture.
- strict adherence to specifications.

### Non-Goals
- Persistence (file or database storage).
- Multi-user support.
- Networking/API capabilities.
- GUI or Web Interface.

## 3. User Persona
**The Developer**: Comfortable with valid CLI tools, values speed and keyboard-driven workflows. Wants to quickly add, list, and complete tasks while staying in the terminal window.

## 4. User Stories
- **US1**: As a user, I want to see a menu of options so I know what I can do.
- **US2**: As a user, I want to add a task with a description so I can remember it.
- **US3**: As a user, I want to list all tasks so I can see what is pending.
- **US4**: As a user, I want to mark a task as complete so I can track progress.
- **US5**: As a user, I want to delete a task so I can remove clutter.
- **US6**: As a user, I want to input an ID to select a specific task.

## 5. Success Criteria
- Application launches without errors.
- Menu is clear and responsive.
- All CRUD operations work as expected in memory.
- Code matches the architecture spec.
- Invalid inputs do not crash the application.
