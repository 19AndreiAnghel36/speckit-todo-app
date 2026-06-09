# Research: Open Shopping List from Task

## Decision: Reuse the existing shared notebook overlay

The new "Open" button will call the same notebook-opening logic already used by shopping-related todo creation so the task list and the notebook remain consistent.

### Rationale

- It matches the user’s request to open the actual shopping list from the task list.
- It keeps the implementation small and consistent with the current frontend architecture.
- It avoids duplicating shopping notebook state or creating a separate view.

## Decision: Keep the shopping list state in browser memory

The current notebook product list and selected tab will remain in the browser’s client-side state for the initial version.

### Rationale

- The feature is a lightweight frontend enhancement.
- No backend persistence is necessary for this change.
- The user’s current session can preserve the list until the page reloads.

## Alternatives considered

- Opening a separate per-task modal: rejected because it would create duplicate notebook state and diverge from the current shared experience.
- Opening a read-only preview: rejected because the user asked to see and continue using the actual list of products.
