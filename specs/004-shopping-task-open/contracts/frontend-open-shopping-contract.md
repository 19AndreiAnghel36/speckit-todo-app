# Frontend Open Shopping Contract

## Trigger

When the user clicks the Open button shown next to a todo whose title is "shopping" or "cumparaturi" (case-insensitive), the page MUST open the existing shared shopping notebook overlay without leaving the current page.

## Behavior

- The overlay MUST show the current shopping products in the blank page.
- The overlay MUST preserve the existing notebook state, including the current product list and selected tab.
- Clicking Open for a non-shopping task MUST have no effect on the notebook experience.
