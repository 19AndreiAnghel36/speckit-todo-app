# Tasks: Frontend UI

**Input**: Design documents from `specs/002-frontend-ui/`

**Prerequisites**: `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/api-contract.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the static frontend structure and prepare the Spring Boot app to serve it.

- [X] T001 Create directory `src/main/resources/static`
- [X] T002 [P] Create `src/main/resources/static/index.html` with the basic todo app layout
- [X] T003 [P] Create `src/main/resources/static/styles.css` with theme variables for `#FCDC4D`, `#313D5A`, `#F0544F`, `#183642`, and `#FDF0D5`
- [X] T004 [P] Create `src/main/resources/static/app.js` with a startup stub to fetch todos from `/todos`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Enable frontend delivery and confirm the existing todo API contract before story-specific UI work begins.

- [X] T005 [P] Verify Spring Boot serves `src/main/resources/static/index.html` at `/`
- [X] T006 [P] Verify the existing backend exposes `GET /todos`, `POST /todos`, `PUT /todos/{id}`, and `DELETE /todos/{id}`
- [X] T007 [P] Add a reusable JavaScript API helper in `src/main/resources/static/app.js` for calling the todo endpoints
- [X] T025 [P] Add integration tests in `src/test/java/com/example/todo/controller/StaticFrontendIntegrationTest.java` for root page, styles, and app.js serving
- [X] T026 [P] Add browser compatibility verification tests for major browsers by checking compatibility meta tags and primary color usage

---

## Phase 3: User Story 1 - Visually polished task manager (Priority: P1)

**Goal**: Deliver the main todo UI with the requested palette and rounded buttons.

**Independent Test**: Open `/` in a browser and confirm tasks load, the palette is used, and buttons appear rounded.

- [X] T008 [US1] Implement the task list section in `src/main/resources/static/index.html`
- [X] T009 [P] [US1] Implement the visual theme and rounded button styles in `src/main/resources/static/styles.css`
- [X] T010 [US1] Implement fetch-and-render logic in `src/main/resources/static/app.js` to display todos from `GET /todos`
- [X] T011 [US1] Implement the create task form in `src/main/resources/static/index.html` and hook it to `POST /todos` in `src/main/resources/static/app.js`
- [X] T012 [US1] Ensure the main action button uses rounded corners and the palette colors in `src/main/resources/static/styles.css`

---

## Phase 4: User Story 2 - Clear task actions and feedback (Priority: P2)

**Goal**: Add explicit task actions and visible success/error feedback.

**Independent Test**: Use the UI to edit and delete tasks and verify that validation and error messaging appear.

- [X] T013 [US2] Add edit and delete controls to each task item in `src/main/resources/static/index.html`
- [X] T014 [US2] Implement task update and delete behavior in `src/main/resources/static/app.js` using `PUT /api/todos/{id}` and `DELETE /api/todos/{id}`
- [X] T015 [P] [US2] Add inline validation and feedback UI elements to `src/main/resources/static/index.html`
- [X] T016 [P] [US2] Implement validation, success messages, and error messages in `src/main/resources/static/app.js`
- [X] T017 [P] [US2] Add styling for action buttons, hover states, and feedback banners in `src/main/resources/static/styles.css`

---

## Phase 5: User Story 3 - Friendly empty and error states (Priority: P3)

**Goal**: Provide clear guidance when the task list is empty or backend operations fail.

**Independent Test**: Load the app with no tasks and simulate a failed request to confirm the UI shows an empty state and error text.

- [X] T018 [US3] Add an empty state message and retry button markup to `src/main/resources/static/index.html`
- [X] T019 [US3] Implement empty state detection and backend error handling in `src/main/resources/static/app.js`
- [X] T020 [P] [US3] Style the empty state, error notifications, and retry button in `src/main/resources/static/styles.css`

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Refine the UI, confirm the theme, and ensure documentation matches the implementation.

- [X] T021 [P] Update `specs/002-frontend-ui/quickstart.md` with exact browser verification steps for the new frontend
- [X] T022 [P] Review and clean up `src/main/resources/static/index.html`, `styles.css`, and `app.js` for consistent naming and comments
- [X] T023 [P] Confirm the UI uses all requested colors and rounded controls consistently in `src/main/resources/static/styles.css`
- [X] T024 [P] Add or update any accessible labels and ARIA hints in `src/main/resources/static/index.html`

---

## Dependencies & Execution Order

- **Phase 1**: Setup can start immediately.
- **Phase 2**: Foundational depends on Setup completion and blocks all user stories.
- **Phase 3**: US1 depends on Phase 2.
- **Phase 4**: US2 depends on Phase 2 and may reuse US1 components.
- **Phase 5**: US3 depends on Phase 2 and can be implemented after the core UI is available.
- **Phase 6**: Polish depends on completing the user story phases.

## Parallel Opportunities

- `T002`, `T003`, and `T004` can run in parallel after `T001` completes.
- `T005`, `T006`, and `T007` are independent foundational checks and can run in parallel.
- Within each story, styling changes (`styles.css`) and JavaScript logic updates (`app.js`) can often be worked on in parallel if they touch different sections.
- Final polish tasks `T021` through `T024` can run in parallel once the frontend is functional.

## Implementation Strategy

1. Complete Phase 1 and Phase 2 to ensure the static frontend is served and the API contract is available.
2. Implement User Story 1 as the MVP slice, then validate the UI loads and tasks display correctly.
3. Add User Story 2 improvements for edit/delete actions and feedback.
4. Add User Story 3 empty/error states for robust user guidance.
5. Finish with Phase 6 polish and documentation updates.
