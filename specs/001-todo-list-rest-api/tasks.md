# Tasks: Todo List REST API

**Input**: Design documents from `specs/001-todo-list-rest-api/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api-contract.md

**Tests**: The examples below intentionally omit test tasks because the feature specification did not explicitly request test-first work.

## Format

- [ ] T001 [P] Description with exact file path
- [ ] T002 [US1] Description with exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Spring Boot project and shared configuration.

- [ ] T001 Create Maven project structure and baseline files in `pom.xml`, `src/main/java/com/example/todo/`, `src/test/java/com/example/todo/`, and `src/main/resources/application.yml`
- [ ] T002 [P] Add Spring Boot 3, Spring Web, Spring Data JPA, H2, Validation, and Test dependencies in `pom.xml`
- [ ] T003 [P] Create the Spring Boot application entry point in `src/main/java/com/example/todo/TodoApplication.java`
- [ ] T004 [P] Configure H2 in-memory database and server settings in `src/main/resources/application.yml`

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the shared domain, persistence, DTO, and error-handling foundations that all user stories depend on.

- [ ] T005 Create the `Todo` entity in `src/main/java/com/example/todo/model/Todo.java`
- [ ] T006 [P] Create DTOs for create, update, and response payloads in `src/main/java/com/example/todo/dto/TodoCreateRequest.java`, `src/main/java/com/example/todo/dto/TodoUpdateRequest.java`, and `src/main/java/com/example/todo/dto/TodoResponse.java`
- [ ] T007 Create the `TodoRepository` in `src/main/java/com/example/todo/repository/TodoRepository.java`
- [ ] T008 Create the `TodoNotFoundException` in `src/main/java/com/example/todo/exception/TodoNotFoundException.java`
- [ ] T009 [P] Create `ErrorResponse` in `src/main/java/com/example/todo/exception/ErrorResponse.java`
- [ ] T010 Create `GlobalExceptionHandler` in `src/main/java/com/example/todo/exception/GlobalExceptionHandler.java`
- [ ] T011 Implement `TodoService` in `src/main/java/com/example/todo/service/TodoService.java`
- [ ] T012 [P] Add controller tests in `src/test/java/com/example/todo/controller/TodoControllerTest.java`
- [ ] T013 [P] Add service tests in `src/test/java/com/example/todo/service/TodoServiceTest.java`
- [ ] T014 [P] Add repository tests in `src/test/java/com/example/todo/repository/TodoRepositoryTest.java`
- [ ] T015 [P] Add validation and not-found error tests in `src/test/java/com/example/todo/controller/TodoControllerValidationTest.java`

## Phase 3: User Story 1 - List all todos (Priority: P1)

**Goal**: Expose the full todo list through the API.

**Independent Test**: The story is complete when `GET /todos` returns `200 OK` and an empty list when no todos exist, and returns all stored todos when data exists.

- [ ] T012 [US1] Implement `GET /todos` in `src/main/java/com/example/todo/controller/TodoController.java`

## Phase 4: User Story 2 - Create a todo (Priority: P1)

**Goal**: Allow clients to create new todo items with validation.

**Independent Test**: The story is complete when `POST /todos` returns `201 Created` with a persisted todo and rejects invalid payloads with `400 Bad Request`.

- [ ] T013 [US2] Implement `POST /todos` in `src/main/java/com/example/todo/controller/TodoController.java`

## Phase 5: User Story 3 - Retrieve one todo (Priority: P2)

**Goal**: Allow clients to fetch the details of a specific todo.

**Independent Test**: The story is complete when `GET /todos/{id}` returns `200 OK` for an existing todo and `404 Not Found` when the todo does not exist.

- [ ] T014 [US3] Implement `GET /todos/{id}` in `src/main/java/com/example/todo/controller/TodoController.java`

## Phase 6: User Story 4 - Update a todo (Priority: P2)

**Goal**: Allow clients to update existing todo fields and completion status.

**Independent Test**: The story is complete when `PUT /todos/{id}` returns `200 OK` with the updated todo and `404 Not Found` when the todo does not exist.

- [ ] T015 [US4] Implement `PUT /todos/{id}` in `src/main/java/com/example/todo/controller/TodoController.java`

## Phase 7: User Story 5 - Delete a todo (Priority: P3)

**Goal**: Allow clients to delete todos by id.

**Independent Test**: The story is complete when `DELETE /todos/{id}` returns `204 No Content` for an existing todo and `404 Not Found` when the todo does not exist.

- [ ] T016 [US5] Implement `DELETE /todos/{id}` in `src/main/java/com/example/todo/controller/TodoController.java`

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validate the implementation against the contract and quickstart guidance.

- [ ] T017 [P] Run `mvn test` and verify the endpoint behavior matches `specs/001-todo-list-rest-api/contracts/api-contract.md`
- [ ] T018 [P] Validate the runtime examples described in `specs/001-todo-list-rest-api/quickstart.md`

## Dependencies & Execution Order

- Phase 1 must complete before Phase 2.
- Phase 2 must complete before any user story phase can begin.
- Phase 3 through Phase 7 can be implemented in priority order, but the controller changes in `TodoController.java` should be coordinated to avoid overlapping edits.
- Phase 8 depends on all user story phases being complete.

## Parallel Opportunities

- Phase 1 tasks T002-T004 can run in parallel.
- Phase 2 tasks T006, T009, and T010 are parallelizable with other Phase 2 work.
- Phase 8 tasks T017 and T018 can run in parallel after all user story work is complete.

## Implementation Strategy

- MVP first: complete Phase 1, Phase 2, and Phase 3, then validate `GET /todos` before moving on.
- Incremental delivery: add Phase 4, Phase 5, Phase 6, and Phase 7 one by one so each story remains independently testable.
- Keep the controller as the single integration point for all endpoints and use the shared service for business logic.
