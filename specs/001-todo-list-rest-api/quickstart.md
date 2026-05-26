# Quickstart: Todo List REST API

## Prerequisites

- Java 17 JDK installed
- Maven 3.8+ installed
- `PORT` 8080 available locally

## Build

From the repository root:

```powershell
mvn clean package
```

## Run

```powershell
mvn spring-boot:run
```

or, after packaging:

```powershell
java -jar target/todo-api-0.0.1-SNAPSHOT.jar
```

## API Examples

### List todos

```powershell
curl http://localhost:8080/todos
```

### Get a todo by ID

```powershell
curl http://localhost:8080/todos/1
```

### Create a todo

```powershell
curl -X POST http://localhost:8080/todos -H "Content-Type: application/json" -d "{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread\"}"
```

### Update a todo

```powershell
curl -X PUT http://localhost:8080/todos/1 -H "Content-Type: application/json" -d "{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread, cheese\",\"completed\":true}"
```

### Delete a todo

```powershell
curl -X DELETE http://localhost:8080/todos/1
```

## Notes

- H2 is configured as an in-memory database, so data is reset when the application restarts.
- Validation errors return HTTP 400 with details in the response body.
- Missing todos return HTTP 404.
