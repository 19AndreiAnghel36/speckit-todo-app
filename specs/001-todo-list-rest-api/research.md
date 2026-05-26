# Research: Todo List REST API

## Decision

Use Java 17 with Spring Boot 3, Spring Data JPA, and H2 in-memory database.
The API will use a standard layered architecture with Controller, Service, Repository layers.
Validation will use Spring Validation annotations and centralized error handling via `@ControllerAdvice`.

## Rationale

- The user explicitly requested Java, Spring Boot, Spring Data JPA, and H2.
- Java 17 is the current long-term support version and matches Spring Boot 3 requirements.
- Spring Data JPA simplifies persistence and is well suited for an in-memory H2 prototype.
- A layered architecture keeps controller logic thin, encapsulates business rules in services, and isolates persistence.
- Spring Validation and exception handling produce clear HTTP 400/404 responses with minimal boilerplate.

## Alternatives Considered

- Plain in-memory collection repository: simpler, but not aligned with the requested Spring Data JPA requirement.
- Reactive WebFlux stack: unnecessary complexity for a basic CRUD API and not requested.
- External database (PostgreSQL, MySQL): not needed for an in-memory prototype and would add setup overhead.
- Non-JPA persistence (JdbcTemplate, MyBatis): provides more control but increases code surface without necessary benefit for this feature.

## Implementation Implications

- The API will expose the required REST endpoints: `GET /todos`, `GET /todos/{id}`, `POST /todos`, `PUT /todos/{id}`, `DELETE /todos/{id}`.
- The `Todo` entity will use a numeric auto-increment `id`, `title`, `description`, `completed`, and `createdDate`.
- `createdDate` will be server-populated and immutable after creation.
- Validation will enforce non-empty titles and sensible request payloads.
- Error handling will translate missing resources and validation failures into proper HTTP responses.
