# Frontend Notebook Contract

## Trigger

When the todo submission handler receives a title that matches "shopping" or "cumparaturi" (case-insensitive), it MUST open the notebook overlay without navigating away from the current page.

## Overlay Behavior

- The overlay MUST render as a centered modal.
- The overlay MUST expose two tabs: "recommended" and "blank page".
- The blank page MUST allow the user to add one product at a time.
- The recommended view MUST display categories and their associated recommended aliments.
- Selecting a recommended aliment MUST add it to the blank-page list.

## State Expectations

The UI state for the notebook should be managed in the browser and preserved for the current session until the page is reloaded.
