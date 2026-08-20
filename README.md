# Notes App (Internship Task 2)

A complete, fully functional Notes Management Web Application built with a Spring Boot backend and a vanilla HTML/CSS/JS frontend.

## Features
- **Create Notes**: Add new notes with title, content, and category.
- **View Notes**: View all notes in a responsive grid layout.
- **Edit Notes**: Modify existing note contents easily via a modal interface.
- **Delete Notes**: Remove notes permanently from the database.
- **Search Notes**: Find notes dynamically by title, content, or category.
- **Organize by Category**: Filter notes (Study, Personal, Work, Ideas, Other).
- **Persistent Storage**: Data safely stored in a MySQL database.
- **Responsive UI**: Works perfectly on Desktop, Tablet, and Mobile.

## Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (Fetch API). No external frameworks.
- **Backend**: Java 17, Spring Boot 3, Spring Web, Spring Data JPA, Jakarta Validation.
- **Database**: MySQL.
- **Build Tool**: Maven.

## Architecture
This project implements a solid n-tier architecture pattern:
`Frontend (HTML/JS) -> REST API -> Controller -> Service Layer -> JPA Repository -> MySQL Database`

## Project Structure
```text
notes-app/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
├── backend/
│   ├── src/main/java/com/notesapp/
│   │   ├── controller/      (REST endpoints)
│   │   ├── service/         (Business logic)
│   │   ├── repository/      (Database operations)
│   │   ├── entity/          (JPA Entities)
│   │   ├── dto/             (Data Transfer Objects)
│   │   ├── exception/       (Global error handling)
│   │   └── NotesApplication.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   │
│   ├── src/test/...
│   └── pom.xml
│
└── README.md
```

## Database Setup

1. Make sure you have MySQL installed and running.
2. Open your MySQL client (e.g., MySQL Workbench or CLI) and log in.
3. The database `notes_app` will be created automatically on startup due to the JDBC URL configuration.
4. Update your MySQL credentials inside `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD_HERE
   ```

## Backend Setup
1. Ensure you have Java 17+ and Maven installed.
2. Navigate to the `backend` folder:
   ```bash
   cd notes-app/backend
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   *(The server will start on `http://localhost:8080`)*

## Frontend Setup
1. Navigate to the `frontend` folder.
2. Simply open `index.html` in your web browser. No local web server is strictly required as the API endpoints are hardcoded to `http://localhost:8080`, and CORS is enabled on the backend.
3. For a better experience, you can serve it via a simple web server, e.g., `npx serve` or using the VSCode Live Server extension.

## API Documentation

All responses are wrapped in a standard JSON format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Endpoints
- `GET /api/notes` - Retrieve all notes.
- `GET /api/notes/{id}` - Retrieve a specific note.
- `GET /api/notes/search?keyword=...` - Search notes.
- `POST /api/notes` - Create a new note.
- `PUT /api/notes/{id}` - Update an existing note.
- `DELETE /api/notes/{id}` - Delete a note.

### API Examples

**Create Note Request:**
```http
POST /api/notes
Content-Type: application/json

{
    "title": "Java OOP",
    "content": "Learn inheritance, polymorphism and abstraction.",
    "category": "Study"
}
```

## Internship Task 2 Requirements Checklist
- [x] Build notes app with frontend UI and backend API.
- [x] Allow users to create, edit, and delete notes.
- [x] Store notes in a database connected to the backend (MySQL).
- [x] Display notes in a clean, organized list on the frontend.
- [x] Complete REST CRUD operations with layered architecture.
- [x] Category filtering and dynamic search.
- [x] Responsive, professional UI with modals and toasts.
- [x] Form validation (frontend + backend).
- [x] Global exception handling.
- [x] Backend JUnit tests for core services.

## Testing
To run the included backend unit and integration tests:
```bash
cd backend
mvn test
```
