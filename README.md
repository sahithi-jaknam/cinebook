# cinebook
Online booking platform for movies, comedy shows and events: Spring Boot + React
# CineBook

An online booking platform for cinema owners and users. Owners post movies,
comedy shows and other events. Users sign up, log in, pick seats and book tickets.

## Tech stack
- Backend: Java 17, Spring Boot, Spring Data JPA, Spring Security (JWT), H2 (Postgres optional)
- Frontend: React (Vite), Axios, React Router, Bootstrap

## Roles
- **OWNER**: posts and manages events, uploads posters, sees bookings
- **USER**: browses events, selects seats, books tickets, views and cancels bookings

## Team
| Member | Responsibility | Branch |
|---|---|---|
| Sahithi | Project setup, auth (JWT), owner side (events, image upload) | `feature/auth-owner` |
| Nithin | User side: browse, seat map, booking, My Bookings | `feature/user-booking` |

## Run locally
**Backend**
    cd backend
    ./mvnw spring-boot:run        # http://localhost:8080

**Frontend**
    cd frontend
    npm install
    npm run dev                   # http://localhost:5173

## Git workflow
- `main` always works. No direct work on `main` after the first skeleton commit.
- Each member works on their own `feature/*` branch and merges through Pull Requests.
- Commit messages: `feat(...)`, `fix(...)`, `chore(...)`, `docs(...)`.
