# Feature Specification: Shopping Notebook

**Feature Branch**: `[003-shopping-notebook]`

**Created**: 2026-06-09

**Status**: Draft

**Input**: User description: "I would like to implement new feature: if input for todo is 'shopping' or 'cumparaturi', it should appear a new window, in the same page of browser, designed as a dictated notebook page. On the top of that page we will have 'recomended' and 'blank page'. On the blank page, we can add products as we wish. On the 'recomended' we will have categories, such as 'cruciferous'. If we click on that category we will have 'recomended aliments' such as 'bruxelles cabbage', 'brocolli', etc."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Open a shopping notebook from a todo entry (Priority: P1)

A user wants to create a shopping-related todo and instantly open a dedicated notebook-style view so they can write and organize shopping items in a more natural way.

**Why this priority**: This is the core value of the feature because it turns a simple todo entry into a meaningful shopping helper experience.

**Independent Test**: Enter a shopping-related todo, then verify that a notebook-style panel opens in the same browser page and allows interaction.

**Acceptance Scenarios**:

1. **Given** the user enters the todo text "shopping", **When** the todo is submitted, **Then** a notebook-style view opens in the same page.
2. **Given** the user enters the todo text "cumparaturi", **When** the todo is submitted, **Then** the same notebook-style view opens in the same page.
3. **Given** the notebook view is open, **When** the user interacts with it, **Then** the page remains within the same browser view without navigating away.
4. **Given** the notebook view is open, **When** the user closes it, **Then** the main todo page remains visible and the user can continue working normally.
5. **Given** the notebook view is already open, **When** the user submits the same shopping-related todo again, **Then** the existing notebook remains visible instead of opening a duplicate overlay.

---

### User Story 2 - Use a blank page for custom products (Priority: P2)

A user wants to add their own products to the notebook so they can create a personalized shopping list.

**Why this priority**: Personal notes and custom products make the feature useful for everyday shopping.

**Independent Test**: Open the notebook, switch to the blank page, add a product, and verify it appears in the list.

**Acceptance Scenarios**:

1. **Given** the notebook view is open, **When** the user selects the blank page tab, **Then** they can enter a product name.
2. **Given** the user enters a product name, **When** they submit it, **Then** the product appears in the blank page list.
3. **Given** the blank page contains items, **When** the user adds another product, **Then** the list grows and remains visible.

---

### User Story 3 - Explore recommended categories and suggestions (Priority: P3)

A user wants to browse suggested categories and recommended aliments so they can discover ideas quickly.

**Why this priority**: Recommendations add convenience and make the feature more helpful, even though the blank-page flow already provides core value.

**Independent Test**: Open the recommended tab, select a category, and verify that matching recommended aliments are shown.

**Acceptance Scenarios**:

1. **Given** the notebook view is open, **When** the user selects the recommended tab, **Then** category cards are displayed.
2. **Given** a category is selected, **When** the user opens it, **Then** recommended aliments for that category appear.
3. **Given** recommended aliments are displayed, **When** the user clicks one, **Then** it can be added to the blank page list.

---

### Edge Cases

- When the user enters an unrelated todo, the notebook view should not appear.
- When the notebook is opened with no items yet, the blank page should show an empty state.
- When the user selects a recommended category with no suggestions, the interface should show a friendly empty message.
- When the notebook is already open and a matching todo is submitted again, the existing notebook should stay visible without creating a duplicate overlay.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST detect todo input values equal to "shopping" or "cumparaturi" (case-insensitive) and open a notebook-style view in the same page.
- **FR-002**: The notebook view MUST include two top-level tabs: "recommended" and "blank page".
- **FR-003**: The blank page MUST allow users to add products as free-form text entries.
- **FR-004**: The recommended view MUST group suggestions by categories such as "cruciferous" and display recommended aliments for the selected category.
- **FR-005**: The user MUST be able to add a recommended aliment to the blank page list from the recommended view.
- **FR-006**: The notebook view MUST remain inside the same browser page without causing a full-page navigation.
- **FR-007**: The notebook experience MUST appear as a centered modal overlay rather than a full-page replacement.
- **FR-008**: The notebook overlay MUST provide a visible close control so the user can dismiss it without leaving the page.
- **FR-009**: Submitting the same shopping-related todo while the notebook is already open MUST keep the existing notebook visible instead of opening a duplicate overlay.

### Key Entities *(include if feature involves data)*

- **Notebook view**: Represents the modal-like or panel view opened from a shopping-related todo entry.
- **Product item**: Represents a product added by the user to the blank page list.
- **Recommendation category**: Represents a grouping of recommended aliments shown in the recommended view.
- **Recommended aliment**: Represents a suggested product that can be added to the blank page list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can open the notebook view from a shopping-related todo entry without leaving the current page.
- **SC-002**: A user can add at least three products to the blank page and see them visibly listed in the same session.
- **SC-003**: A user can open the recommended tab, select at least one category, and add one recommended aliment to the blank page list.
- **SC-004**: The notebook overlay becomes visible within 500 milliseconds after submitting a matching todo in a typical local desktop browser, and it can be closed without leaving the page.

## Assumptions

- The feature is an enhancement to the existing todo UI and uses the current browser-based interface.
- The notebook experience is intended for a single-page interaction and does not require persistence beyond the current session.
- Suggested categories and aliments are predefined for the initial version.
- The feature should work with the existing todo entry flow without requiring a new page load.
