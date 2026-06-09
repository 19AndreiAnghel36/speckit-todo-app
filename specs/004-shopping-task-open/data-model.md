# Data Model: Open Shopping List from Task

## Entities

### ShoppingTaskAction
Represents the UI control shown next to a shopping-related todo entry.

| Field | Type | Notes |
| --- | --- | --- |
| isVisible | boolean | True only for shopping-related todos |
| label | string | Always "Open" |

### NotebookOverlay
Represents the shared notebook overlay used by the shopping flow.

| Field | Type | Notes |
| --- | --- | --- |
| isOpen | boolean | Indicates whether the overlay is visible |
| activeTab | string | Either "recommended" or "blank-page" |
| products | array<string> | User-added products shown on the blank page |
| selectedCategory | string | Currently highlighted recommended category |

## Relationships

- A shopping task action opens the shared NotebookOverlay.
- The NotebookOverlay contains the current shopping product list shown to the user.

## Validation Rules

- The Open button should appear only for shopping-related todo titles.
- Opening the notebook should preserve the current product list and selected tab state.
