# Data Model: Shopping Notebook

## Entities

### NotebookOverlay
Represents the modal overlay that appears from a matching todo entry.

| Field | Type | Notes |
| --- | --- | --- |
| isOpen | boolean | Indicates whether the notebook overlay is visible |
| activeTab | string | Either "recommended" or "blank-page" |
| products | array<string> | User-added products shown on the blank page |
| selectedCategory | string | The currently selected recommended category |

### ProductItem
Represents a product added by the user on the blank page.

| Field | Type | Notes |
| --- | --- | --- |
| id | string | Unique identifier generated in the browser |
| label | string | Trimmed product text entered by the user |

### RecommendationCategory
Represents a group of suggested products in the recommended tab.

| Field | Type | Notes |
| --- | --- | --- |
| key | string | Stable identifier such as "cruciferous" |
| title | string | Display label such as "Cruciferous" |
| items | array<string> | Recommended aliments for the category |

### RecommendedItem
Represents an individual suggestion that can be moved into the blank-page list.

| Field | Type | Notes |
| --- | --- | --- |
| label | string | The text shown to the user |
| categoryKey | string | Parent category key |

## Relationships

- A NotebookOverlay contains zero or more ProductItem entries.
- A NotebookOverlay references one active RecommendationCategory at a time.
- A RecommendationCategory contains one or more RecommendedItem values.

## Validation Rules

- Product labels must be trimmed and cannot be empty.
- Duplicate product entries may be allowed or deduplicated; the initial implementation should avoid duplicate clutter by preventing exact duplicates.
- Recommended category selection should default to the first available category when the overlay opens.
