# Research: Shopping Notebook

## Decision: Modal overlay notebook triggered by matching todo titles

The feature will open a centered modal overlay when a newly submitted todo title matches "shopping" or "cumparaturi" (case-insensitive).

### Rationale

- It matches the requested "new window in the same page" behavior while preserving the existing todo list context.
- A modal overlay is easy to implement with the existing static HTML/CSS/JavaScript setup.
- It keeps the experience focused and avoids a full-page navigation or a disruptive layout change.

## Decision: Two-tab notebook layout with client-side state

The notebook will include a top tab strip with "recommended" and "blank page". The blank page will store user-added products in browser memory for the current session, while the recommended tab will show predefined categories and aliments.

### Rationale

- The feature is lightweight and does not require persistence or backend storage for the initial version.
- The existing app already uses a single-page frontend, so client-side state is the most practical approach.

## Alternatives considered

- Full-screen page replacement: rejected because it interrupts the todo experience and is less focused than a modal overlay.
- Side drawer: rejected because the requested experience reads more like a notebook or overlay than a persistent side panel.
- Inline section below the task form: rejected because it would not feel like a dedicated notebook window.
