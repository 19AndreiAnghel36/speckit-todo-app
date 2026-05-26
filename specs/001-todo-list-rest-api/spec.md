# Feature Specification: Todo List REST API

**Feature Branch**: `001-todo-list-rest-api`

**Created**: 2026-05-21

**Status**: Draft

**Input**: User description: "Create specifications for a Todo List REST API with the following endpoints:
- GET /todos - return all todos
- GET /todos/{id} - return a single todo
- POST /todos - create a new todo
- PUT /todos/{id} - update a todo
- DELETE /todos/{id} - delete a todo

Each todo should have: id, title, description, completed status, created date."

## Clarifications

### Session 2026-05-21

- Q: Should the todo `id` be numeric auto-increment, UUID, short slug, or flexible? → A: Numeric auto-increment

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Manage todo list (Priority: P1)

A user wants to see the full list of todos and confirm which tasks are complete.

**Why this priority**: This is the primary read experience for the todo API and establishes the core data contract.

**Independent Test**: Send a GET request to `/todos` and verify the response contains all stored todos and an empty list when no todos exist.

**Acceptance Scenarios**:

1. **Given** no todos exist, **When** the client requests `GET /todos`, **Then** the API returns an empty list with a 200 status.
2. **Given** multiple todos exist, **When** the client requests `GET /todos`, **Then** the API returns all todos with current `id`, `title`, `description`, `completed`, and `createdDate` fields.

---

### User Story 2 - Create a new todo (Priority: P1)

A user wants to add a new todo item with a title, description, and default incomplete status.

**Why this priority**: Creating todos is core to the feature and must be available before users can manage tasks.

**Independent Test**: Send a POST request to `/todos` and verify the response contains a saved todo with all required fields set.

**Acceptance Scenarios**:

1. **Given** valid title and description, **When** the client sends `POST /todos`, **Then** the API returns the created todo with a generated `id`, `completed` set to false, and `createdDate` populated.
2. **Given** a missing required field, **When** the client sends `POST /todos`, **Then** the API returns a 400 status with a validation error.

---

### User Story 3 - View a single todo (Priority: P2)

A user wants to inspect the details of a specific todo item.

**Why this priority**: Single-item retrieval supports detail views and direct task lookups.

**Independent Test**: Send a GET request to `/todos/{id}` and verify the API returns the correct todo or a 404 when not found.

**Acceptance Scenarios**:

1. **Given** a todo exists, **When** the client requests `GET /todos/{id}`, **Then** the API returns that todo with all expected fields.
2. **Given** no todo exists for the provided `id`, **When** the client requests `GET /todos/{id}`, **Then** the API returns a 404 status.

---

### User Story 4 - Update an existing todo (Priority: P2)

A user wants to change a todo’s title, description, or completed status.

**Why this priority**: Updating tasks is necessary for daily workflow and to keep the todo list accurate.

**Independent Test**: Send a PUT request to `/todos/{id}` and verify the returned todo reflects updates, or a 404 if the todo does not exist.

**Acceptance Scenarios**:

1. **Given** an existing todo, **When** the client sends `PUT /todos/{id}` with updated values, **Then** the API returns the updated todo and preserves the original `id` and `createdDate`.
2. **Given** no todo exists for the provided `id`, **When** the client sends `PUT /todos/{id}`, **Then** the API returns a 404 status.

---

### User Story 5 - Delete a todo (Priority: P3)

A user wants to remove a todo they no longer need.

**Why this priority**: Deleting todos keeps the list manageable and completes the CRUD lifecycle.

**Independent Test**: Send a DELETE request to `/todos/{id}` and verify the item is removed or a 404 is returned if it did not exist.

**Acceptance Scenarios**:

1. **Given** an existing todo, **When** the client sends `DELETE /todos/{id}`, **Then** the API removes the todo and returns a 204 status.
2. **Given** no todo exists for the provided `id`, **When** the client sends `DELETE /todos/{id}`, **Then** the API returns a 404 status.

---

### Edge Cases

- Requests with a non-numeric `id` format MUST return `400 Bad Request` with a validation error.
- Requests with a numeric `id` that does not exist MUST return `404 Not Found`.
- Creation requests with empty or whitespace-only titles MUST be rejected with `400 Bad Request`.
- Update requests MUST preserve `id` and `createdDate`; those fields must not be overwritten by client input.
- Duplicate titles MAY be allowed unless a future requirement explicitly restricts them.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide `GET /todos` to return all todo items.
- **FR-002**: System MUST provide `GET /todos/{id}` to return a single todo item by unique identifier.
- **FR-003**: System MUST provide `POST /todos` to create a new todo item with `title`, `description`, and default `completed` status.
- **FR-004**: System MUST provide `PUT /todos/{id}` to update an existing todo’s `title`, `description`, or `completed` status.
- **FR-005**: System MUST provide `DELETE /todos/{id}` to delete an existing todo item.
- **FR-006**: Each todo item MUST include `id`, `title`, `description`, `completed`, and `createdDate` fields in API responses.
- **FR-007**: The API MUST return a 404 status when a requested todo `id` does not exist.
- **FR-008**: The API MUST validate create and update requests and return a 400 status for missing required fields or invalid data.
- **FR-009**: The API MUST preserve `id` and `createdDate` when a todo is updated.
- **FR-010**: The API MUST return a 204 status when a todo is successfully deleted.

### Key Entities *(include if feature involves data)*

- **Todo**: Represents a task item with a unique identifier, title text, optional description, completion status, and creation timestamp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can retrieve the full todo list using `GET /todos` and see all saved items.
- **SC-002**: Users can create a new todo using `POST /todos` and receive a response containing `id`, `title`, `description`, `completed`, and `createdDate`.
- **SC-003**: Users can update a todo using `PUT /todos/{id}` and verify the returned todo reflects the requested changes.
- **SC-004**: Users can delete a todo using `DELETE /todos/{id}` and confirm it is no longer returned by `GET /todos`.
- **SC-005**: The API returns a 404 status for requests targeting a nonexistent todo `id`.

## Assumptions

- The API is intended for authenticated or internal clients and does not require user-level authorization for this initial feature.
- Data persistence may be implemented with an in-memory or lightweight storage strategy for the first iteration.
- `createdDate` is set by the server when the todo is created and is not modifiable through updates.
- `id` is a server-generated numeric auto-increment identifier for todos.
- Duplicate todo titles are allowed unless later requirements explicitly restrict them.
