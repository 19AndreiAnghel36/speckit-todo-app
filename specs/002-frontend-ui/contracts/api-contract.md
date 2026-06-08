# API Contract: Frontend Integration

## Target
The frontend consumes the existing Todo REST API provided by the backend.

## Endpoints

### GET /todos
- Description: Retrieve the current list of todo items.
- Response: `200 OK`
- Response body: JSON array of todo objects.

### POST /todos
- Description: Create a new todo item.
- Request body: JSON with required `title` and optional `description`.
- Response: `201 Created`
- Response body: JSON object for the created todo.

### PUT /todos/{id}
- Description: Update an existing todo item.
- Path parameters: `id` of the todo.
- Request body: JSON with updated fields such as `title`, `description`, and `completed`.
- Response: `200 OK`
- Response body: JSON object for the updated todo.

### DELETE /todos/{id}
- Description: Delete a todo item.
- Path parameters: `id` of the todo.
- Response: `204 No Content`

## Frontend consumption expectations
- The frontend expects the API to return JSON payloads with `id`, `title`, `completed`, and optional `description`.
- Error responses should include meaningful messages so the UI can display user-friendly feedback.
- The frontend relies on standard HTTP status codes for success and failure handling.
- The frontend is implemented as a static app served from the Spring Boot backend and must be operable in Chrome, Firefox, Opera, and Edge.
