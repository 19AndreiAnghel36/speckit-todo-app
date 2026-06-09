# Tasks: Shopping Notebook

**Input**: Design documents from `/specs/003-shopping-notebook/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the existing static frontend structure and test harness for the notebook feature

- [X] T001 Review the existing frontend entry points and test coverage in src/main/resources/static/index.html, src/main/resources/static/app.js, src/main/resources/static/styles.css, and src/test/java/com/example/todo/controller/StaticFrontendIntegrationTest.java
- [X] T002 [P] Add notebook placeholder markup and tab structure in src/main/resources/static/index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared notebook state and styling that all user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 Create shared notebook state, modal open/close helpers, and tab switching logic in src/main/resources/static/app.js
- [X] T004 [P] Add modal overlay, tab, and notebook layout styles in src/main/resources/static/styles.css

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Open a shopping notebook from a todo entry (Priority: P1) 🎯 MVP

**Goal**: Show a notebook-style modal overlay when a todo title matches shopping-related keywords.

**Independent Test**: Submit a todo titled "shopping" or "cumparaturi" and verify that the overlay opens in the same browser page.

### Tests for User Story 1

- [X] T005 [P] [US1] Add a frontend interaction test for the modal trigger in src/test/java/com/example/todo/controller/StaticFrontendIntegrationTest.java

### Implementation for User Story 1

- [X] T006 [P] [US1] Detect shopping-related todo titles in src/main/resources/static/app.js
- [X] T007 [US1] Open and close the notebook modal overlay without navigation in src/main/resources/static/app.js
- [X] T008 [US1] Connect the modal overlay to the existing todo submission flow in src/main/resources/static/index.html and src/main/resources/static/app.js

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Use a blank page for custom products (Priority: P2)

**Goal**: Let users add their own products on the blank page inside the notebook.

**Independent Test**: Open the notebook, select the blank page, add a product, and verify it appears in the list.

### Tests for User Story 2

- [X] T009 [P] [US2] Add a frontend interaction test for blank-page product entry in src/test/java/com/example/todo/controller/ShoppingNotebookFrontendTest.java

### Implementation for User Story 2

- [X] T010 [P] [US2] Render the blank-page form and product list in src/main/resources/static/index.html
- [X] T011 [US2] Manage blank-page products with client-side state and duplicate prevention in src/main/resources/static/app.js
- [X] T012 [US2] Style the blank-page list, input, and empty state in src/main/resources/static/styles.css

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Explore recommended categories and suggestions (Priority: P3)

**Goal**: Show predefined recommendation categories and let users add suggested aliments to the blank page.

**Independent Test**: Open the recommended tab, pick a category, and verify that suggested aliments can be added to the blank page list.

### Tests for User Story 3

- [X] T013 [P] [US3] Add a frontend interaction test for recommended-category selection in src/test/java/com/example/todo/controller/ShoppingNotebookFrontendTest.java

### Implementation for User Story 3

- [X] T014 [P] [US3] Render recommended categories and category details in src/main/resources/static/index.html
- [X] T015 [US3] Add recommendation data and add-to-blank-page behavior in src/main/resources/static/app.js
- [X] T016 [US3] Style category cards, recommendation lists, and add buttons in src/main/resources/static/styles.css

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improve usability, accessibility, and regression coverage across the notebook experience

- [X] T017 [P] Update static frontend assertions and docs in src/test/java/com/example/todo/controller/StaticFrontendIntegrationTest.java and specs/003-shopping-notebook/quickstart.md
- [X] T018 Refine accessibility, focus handling, and browser-safe behavior for the notebook overlay in src/main/resources/static/index.html, src/main/resources/static/styles.css, and src/main/resources/static/app.js

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Should be independently testable from US1
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Should be independently testable from US1/US2

### Parallel Opportunities

- T002 can run in parallel with T001
- T004 can run in parallel with T003
- Tests for each story can be written in parallel with the corresponding implementation work
- User stories can be implemented in parallel once the foundational tasks are complete

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Verify the modal opens for shopping-related todos
5. Add User Story 2 and User Story 3 incrementally

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Validate
3. Add User Story 2 → Test independently → Validate
4. Add User Story 3 → Test independently → Validate
