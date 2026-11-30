---
name: architecture-rules
description: Project-specific architecture rules for sistema-reservas-canchas
---

# Architecture rules

## Structure
- `Backend/src/routes/`: Route declarations and middleware bindings.
- `Backend/src/controllers/`: HTTP adapters and request/response coordination.
- `Backend/src/services/`: Core business logic, validations, transactions, and mailer calls.
- `Backend/src/middleware/`: JWT verification and RBAC role authorization.
- `Backend/prisma/`: Schema and versioned SQLite migration history.
- `Frontend/src/`: React client views, components, contexts, and API services.

## Data access
- SQLite with Prisma ORM (`dev.db`).
- All multi-step mutations (booking checks, payment confirmation) must run inside `prisma.$transaction`.
- Database schema changes are tracked via `prisma migrate dev`.

## Validation and errors
- DTO interfaces for typed controller and service payloads (`CreateReservationDTO`, `ProcessPaymentDTO`).
- Centralized Express error handler returning `{ error: message }` with appropriate status codes.
- Overlap collision validation: `fecha_inicio < nueva_fin AND fecha_fin > nueva_inicio`.

## Security
- JWT authentication for protected routes via `authMiddleware`.
- RBAC authorization via `requireRole(['ADMIN'])` for court creation, modification, and deletion.
- Passwords hashed with bcryptjs (salt rounds = 10); never returned in responses.

## Testing
- Test runner: Jest with ts-jest and Supertest.
- Mocking: Prisma client mocked in unit tests (`src/__mocks__/prisma.ts`); disposable DB in integration tests.

## Operations
- Ports: 3000 (Backend API), 5173 (Frontend Web).
- No hanging background processes after running tests or servers.
