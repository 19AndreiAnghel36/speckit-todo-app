# Data Model: Todo List REST API

## Entity: Todo

Represents a single todo item persisted by the API.

- `id` (Long)
  - Server-generated numeric primary key
  - Auto-increment identity
- `title` (String)
  - Required
  - Non-blank
  - Maximum length 255 characters
- `description` (String)
  - Optional text
  - Can be empty
- `completed` (boolean)
  - Indicates whether the todo is finished
  - Defaults to `false` on creation
- `createdDate` (`LocalDateTime`)
  - Set by the server when the todo is created
  - Immutable after creation

## DTOs

### TodoCreateRequest

- `title` (String, required)
- `description` (String, optional)

### TodoUpdateRequest

- `title` (String, required)
- `description` (String, optional)
- `completed` (boolean, required)

### TodoResponse

- `id` (Long)
- `title` (String)
- `description` (String)
- `completed` (boolean)
- `createdDate` (`LocalDateTime`)

## Validation Rules

- `title` is required and must not be blank.
- `description` may be omitted or empty.
- `completed` is required on update requests.
- `createdDate` is not accepted from client payloads.

## Relationships

- None. This feature is a single standalone entity with no external entity relationships.

## State Transitions

- Newly created todos start with `completed = false`.
- Todos may transition between `completed = false` and `completed = true` via `PUT /todos/{id}`.
- `createdDate` remains constant once the todo is created.
