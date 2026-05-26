# API Contract: Todo List REST API

## Base URL

`http://localhost:8080`

## Endpoints

### GET /todos

Returns all todos.

Response: 200 OK

```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "createdDate": "2026-05-22T12:34:56"
  }
]
```

### GET /todos/{id}

Returns a single todo by ID.

Response: 200 OK

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdDate": "2026-05-22T12:34:56"
}
```

Response when the path `id` is not numeric: 400 Bad Request

Response when the numeric `id` does not exist: 404 Not Found

### POST /todos

Creates a new todo.

Request body:

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

Response: 201 Created

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdDate": "2026-05-22T12:34:56"
}
```

Validation failure: 400 Bad Request

### PUT /todos/{id}

Updates an existing todo.

Request body:

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread, cheese",
  "completed": true
}
```

Response: 200 OK

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread, cheese",
  "completed": true,
  "createdDate": "2026-05-22T12:34:56"
}
```

Missing todo: 404 Not Found

Validation failure: 400 Bad Request

### DELETE /todos/{id}

Deletes a todo by ID.

Response: 204 No Content

Missing todo: 404 Not Found

## Todo Schema

```json
{
  "id": 1,
  "title": "string",
  "description": "string",
  "completed": false,
  "createdDate": "2026-05-22T12:34:56"
}
```

- `id`: numeric auto-increment identifier
- `title`: required string
- `description`: optional string
- `completed`: boolean
- `createdDate`: server-set timestamp in ISO-8601 format
