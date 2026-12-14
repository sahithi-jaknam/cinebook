# CineBook

An online booking platform for movies, comedy shows and other events.
Cinema **owners** post events with a poster image and see who booked them.
**Users** sign up, browse events, pick seats on a seat map, pay with a mock
"Pay now" button, and view or cancel their bookings.

## Tech stack
- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, Spring Security with JWT, H2 file database
- **Frontend:** React (Vite), Axios, React Router, Bootstrap

## Roles
- **OWNER:** creates, edits and deletes their own events (with poster upload) and sees the bookings for each event
- **USER:** browses events, selects seats, books tickets, and views or cancels bookings

## Team
| Member | Responsibility | Branch |
|---|---|---|
| Sahithi | Project setup, auth (JWT), owner side (events, image upload, bookings view) | `feature/auth-owner` |
| Nithin | User side: browse, seat map, booking, My Bookings | `feature/user-booking` |

## Run locally (Windows)

Requirements: **JDK 21** (`java -version` should show 21) and **Node.js 20+**.

**1. Backend** (http://localhost:8080). In PowerShell:

```powershell
cd backend
.\mvnw spring-boot:run
```

The H2 database is stored in `backend/data/`, and uploaded posters go to `backend/uploads/`.
The H2 console is at http://localhost:8080/h2-console (JDBC URL `jdbc:h2:file:./data/cinebook`, user `sa`, no password).

**2. Frontend** (http://localhost:5173). In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173, sign up as an **Owner** to post an event, then sign up as a **User** in another browser or a private window to book seats.

On macOS or Linux, use `./mvnw spring-boot:run` instead.

## API endpoints

Protected endpoints need the header `Authorization: Bearer <token>`. You get the token from the login endpoint.

### Auth (public)
| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/signup` | `{name, email, password, role}` with role `USER` or `OWNER`. Returns 201, or 409 if the email already exists |
| POST | `/api/auth/login` | `{email, password}`. Returns `{token, userId, name, role}`, or 401 |

### Owner (role OWNER, own events only)
| Method | Path | Description |
|---|---|---|
| POST | `/api/owner/events` | multipart: `title, type, description, language, venue, dateTime, price, rows, seatsPerRow` and file `image` |
| GET | `/api/owner/events` | my events |
| GET | `/api/owner/events/{id}` | one of my events |
| PUT | `/api/owner/events/{id}` | multipart update (`image` optional) |
| DELETE | `/api/owner/events/{id}` | delete (409 if the event has bookings) |
| GET | `/api/owner/events/{id}/bookings` | `[{bookingId, userName, seats[], totalAmount}]` |

### Events (public)
| Method | Path | Description |
|---|---|---|
| GET | `/api/events?type=&q=&language=` | browse and search events |
| GET | `/api/events/{id}` | event details |
| GET | `/api/events/{id}/seats` | seat map with booked seats |

### Bookings (logged-in user)
| Method | Path | Description |
|---|---|---|
| POST | `/api/bookings` | `{eventId, seats: ["A1","A2"]}`. Returns 409 if a seat is already taken |
| GET | `/api/bookings/my` | my bookings |
| DELETE | `/api/bookings/{id}` | cancel a booking (its seats are released) |

Uploaded posters are served at `/uploads/<file>`.

## Git workflow
- `main` always works. Nobody works directly on `main` after the first skeleton commit.
- Each member works on their own `feature/*` branch and merges through pull requests.
- Commit messages use `feat(...)`, `fix(...)`, `chore(...)` and `docs(...)`.
