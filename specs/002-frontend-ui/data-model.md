# Data Model: Frontend UI

## Entities

### Todo item
- **id**: Unique identifier for the task.
- **title**: The task name entered by the user.
- **completed**: Boolean flag representing whether the task is done.
- **createdAt**: Timestamp when the task was created (optional display field).
- **description**: Optional descriptive note for the task.

### UI state
- **tasks**: List of current todo items loaded from the backend.
- **currentInput**: The contents of the task input field.
- **editingTaskId**: ID of the task currently being edited, if any.
- **loading**: Boolean flag indicating whether the frontend is waiting for backend data.
- **errorMessage**: User-visible error text shown when an operation fails.
- **successMessage**: Short confirmation text shown on successful operations.

## Relationships
- A single user interface displays a collection of `Todo item` entities.
- `UI state` is derived from the current `tasks` list plus transient form and status values.

## Validation Rules
- **title** is required and must not be empty or whitespace-only.
- **completed** is optional for UI rendering but should be provided by the backend for task state.
- The frontend rejects submissions with invalid input and displays inline validation feedback.

## Notes
- The frontend does not add new persistent entities beyond the existing todo item model.
- The UI state is ephemeral and resets on page reload while the backend storage persists tasks.
