# Implementation Plan: Shopping Notebook

**Branch**: `[003-shopping-notebook]` | **Date**: 2026-06-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-shopping-notebook/spec.md`

## Summary

Add a shopping notebook experience to the existing todo UI. When a user creates a todo titled "shopping" or "cumparaturi" (case-insensitive), the app opens a centered modal overlay in the same page. The overlay provides a notebook-style interface with two tabs: "recommended" and "blank page". The blank page supports adding free-form product entries, and the recommended tab exposes predefined categories with suggested aliments that can be added to the blank-page list.

## Technical Context

**Language/Version**: Java 17, HTML/CSS/JavaScript

**Primary Dependencies**: Spring Boot 3.3.5, Maven, JUnit 5, MockMvc

**Storage**: N/A for the initial feature; state remains client-side in the browser session

**Testing**: JUnit 5, MockMvc for static asset and UI integration coverage

**Target Platform**: Modern desktop browsers (Chrome, Firefox, Opera, Edge)

**Project Type**: Web application

**Performance Goals**: Immediate overlay response after submitting a matching todo entry

**Constraints**: Keep the implementation lightweight, preserve existing todo CRUD behavior, and avoid backend API changes unless necessary

**Scale/Scope**: Single-page frontend enhancement for the existing todo app

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] The feature remains aligned with the existing Spring Boot and REST conventions.
- [x] No new backend persistence model is required; client-side notebook state is acceptable for the initial version.
- [x] Existing todo CRUD endpoints remain unchanged, so the API contract is preserved.
- [x] Frontend behavior will be covered by integration tests and static asset tests.
- [x] The change stays focused on a small, maintainable enhancement to the current UI.

## Project Structure

### Documentation (this feature)

```text
specs/003-shopping-notebook/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── spec.md
```

### Source Code (repository root)

```text
src/
├── main/
│   └── resources/
│       └── static/
│           ├── index.html
│           ├── styles.css
│           └── app.js
└── test/
    └── java/
        └── com/example/todo/controller/
            └── StaticFrontendIntegrationTest.java
```

**Structure Decision**: Extend the existing static frontend assets and add targeted integration coverage without introducing new backend modules.

## Complexity Tracking

No constitution violations or additional complexity justifications are required for this feature.
