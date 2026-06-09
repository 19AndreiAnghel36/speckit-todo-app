# Feature Specification: Open Shopping List from Task

**Feature Branch**: `[004-shopping-task-open]`

**Created**: 2026-06-09

**Status**: Draft

**Input**: User description: "Ok. Now we have a little problem. When we create the 'shopping' or 'cumparaturi' feature, in the 'Tasks' tab (where we have that refresh button), we can see 'cumparaturi' but we cannot see the actual shopping list. I want to have a button 'open', and when we press it tu see the actual list of products that I must buy"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Open the shopping list from a shopping task (Priority: P1)

A user wants to see the shopping notebook contents directly from the task list entry for a shopping-related todo.

**Why this priority**: This is the core value because the task list currently shows the shopping task but does not expose the actual list of products.

**Independent Test**: Create a shopping-related todo, then verify that an "Open" button appears next to it and that pressing it shows the shopping list content.

**Acceptance Scenarios**:

1. **Given** the user has created a todo titled "shopping" or "cumparaturi", **When** the task list is displayed, **Then** an "Open" button is shown for that task.
2. **Given** the user presses the "Open" button on a shopping-related task, **When** the notebook overlay is displayed, **Then** the existing stored shopping products are visible.
3. **Given** the user presses the "Open" button for a non-shopping task, **When** the action is triggered, **Then** no shopping list is shown and the normal task behavior remains unchanged.

---

### Edge Cases

- When no shopping notebook data exists yet, the open action should still open the notebook with an empty blank page.
- When the shopping notebook is already open, pressing the task's "Open" button should keep the current notebook visible instead of creating a duplicate experience.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The task list MUST display an "Open" button for shopping-related todos created with the titles "shopping" or "cumparaturi" (case-insensitive).
- **FR-002**: Pressing the "Open" button MUST show the shopping notebook overlay with the stored shopping products visible in the blank page.
- **FR-003**: The system MUST preserve the shopping products created in the notebook so they remain available when the user later opens the list again.
- **FR-004**: The "Open" action MUST work without navigating away from the current page.
- **FR-005**: The feature MUST not change the behavior of non-shopping tasks.
- **FR-006**: The "Open" action MUST reuse the same shared notebook overlay and the same shopping list state that was already created for the shopping notebook experience.

### Key Entities *(include if feature involves data)*

- **Shopping task**: Represents the todo entry that triggers the shopping notebook experience.
- **Shopping notebook state**: Represents the product list and notebook view state associated with a shopping task.
- **Product item**: Represents a product stored in the shopping notebook list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can see an "Open" button for a shopping-related task in the task list.
- **SC-002**: A user can open the shopping notebook from that button and see the stored products in the same session.
- **SC-003**: The shopping notebook remains available after closing and reopening it from the task list.

## Assumptions

- The feature builds on the existing shopping notebook experience already implemented in the static frontend.
- Shopping notebook data is stored in the browser session for the initial version.
- The task list should remain simple and not require a new page or backend change.
