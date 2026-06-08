# Research: Frontend UI for Todo App

## Decision
Choose a static frontend delivered by the existing Spring Boot backend, built with vanilla HTML, CSS, and JavaScript.

## Rationale
- The current repository is a Spring Boot application with no separate frontend project.
- A static frontend minimizes complexity and avoids introducing a new build toolchain.
- The requested UI improvements can be implemented effectively with CSS styling and lightweight JavaScript.
- Serving the UI from `src/main/resources/static` keeps deployment and local development consistent with the existing backend.
- Using standard HTML, CSS, and browser APIs supports compatibility across Chrome, Firefox, Opera, and Edge.

## Alternatives Considered
- **React/Vite or Angular**: Rejected because it would add a full frontend build pipeline and increase project scope for this initial feature.
- **Server-side rendering with Thymeleaf**: Rejected because the task requires a modern browser-based interactive UI and a static client better supports responsive UX without extra server-side templates.
- **Separate frontend service**: Rejected because the existing backend already provides a natural host for the static assets and reduces integration overhead.

## Palette and UX Guidance
- Use `#FCDC4D` for bright accents and callouts.
- Use `#313D5A` as a strong, readable text/background color.
- Use `#F0544F` for primary action buttons and alerts.
- Use `#183642` for deep backgrounds and contrast.
- Use `#FDF0D5` for surfaces, cards, and lighter backgrounds.
- Apply rounded corners consistently on buttons and card surfaces to meet the requested design style.
