# Quickstart: Frontend UI

## Run the application

1. Open a terminal at the project root: `D:\Projects\SpecKit-Todo`
2. Start the Spring Boot application:

```powershell
mvn spring-boot:run
```

3. Open the browser at:

```text
http://localhost:8080
```

## What this starts
- The existing backend service
- The new frontend static assets served from `src/main/resources/static`

## Verify the UI

- The homepage should display the todo interface with the requested palette and rounded buttons.
- Create, edit, and delete tasks to verify CRUD flows.
- Confirm empty state and error handling are visible when no tasks exist or when backend requests fail.

## Development notes

- Frontend files are located under `src/main/resources/static`.
- Update `index.html`, `styles.css`, and `app.js` to alter visual styling or interaction behavior.
- Backend API behavior remains unchanged; the frontend consumes the existing todo CRUD endpoints.
