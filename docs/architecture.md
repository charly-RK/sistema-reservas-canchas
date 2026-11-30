# sistema-reservas-canchas - Architecture

## 1. Purpose
A sports court reservation and payment management platform that allows users to register, browse courts (football, tennis, basketball), book reservation slots with conflict detection, process simulated payments, receive email receipts, and manage bookings. Administrators have full management capabilities over court availability and system records.

## 2. Stack
- **Backend Runtime:** Node.js (v18+) with TypeScript
- **Backend Framework:** Express.js 5
- **Database & ORM:** SQLite with Prisma ORM 6
- **Authentication & Security:** JWT (JSON Web Tokens), bcryptjs password hashing
- **Mailing:** Nodemailer (SMTP transport)
- **Frontend Framework:** React 18 with Vite, TypeScript
- **Frontend Styling & UI:** TailwindCSS, Radix UI / Shadcn UI components
- **Frontend State & Networking:** React Context API, React Router, Axios
- **Testing:** Jest, ts-jest, Supertest

## 3. Structure
```
sistema-reservas-canchas/
├── Backend/
│   ├── prisma/
│   │   ├── migrations/       # Versioned Prisma migration history
│   │   ├── schema.prisma     # SQLite data models and relations
│   │   └── seed.ts           # Initial database seeding script
│   ├── src/
│   │   ├── controllers/      # HTTP request handling and response formatting
│   │   ├── routes/           # Express route definitions and middleware binding
│   │   ├── services/         # Core business logic and database transactions
│   │   ├── middleware/       # Authentication (JWT) and authorization (RBAC)
│   │   ├── security/         # Security-focused test suites
│   │   ├── integration/      # End-to-end integration test suites
│   │   ├── performance/      # Load and concurrency simulation scripts
│   │   ├── app.ts            # Express application setup and global handlers
│   │   ├── index.ts          # Server entry point
│   │   └── prisma.ts         # Singleton Prisma client instance
│   ├── package.json
│   └── tsconfig.json
├── Frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI and domain components (courts, bookings)
│   │   ├── contexts/         # Global state providers (AuthContext, BookingsContext)
│   │   ├── pages/            # Page-level route views (Admin, Booking, History)
│   │   ├── services/         # API client configurations (Axios)
│   │   ├── types/            # TypeScript domain interfaces
│   │   ├── App.tsx           # Route definitions and provider wiring
│   │   └── main.tsx          # React application entry point
│   ├── package.json
│   └── vite.config.ts
├── docs/
│   └── architecture.md       # System architectural specification
├── AGENTS.md                 # Agent and developer contribution guidelines
└── README.md                 # Project overview and execution instructions
```

## 4. Layers and boundaries
- **Routes Layer (`src/routes/`):**
  Declares URL endpoints, attaches authentication (`authMiddleware`) and role-based access control (`requireRole`) middleware, and routes requests to controllers.
- **Controllers Layer (`src/controllers/`):**
  Accepts HTTP requests, validates incoming parameters, forwards data to services, and returns formatted JSON responses with appropriate HTTP status codes. Controllers do not execute business logic or communicate directly with Prisma.
- **Services Layer (`src/services/`):**
  Contains business rules, interval overlap algorithms, transaction execution, and external side effects (email dispatch). Interacts directly with the database via Prisma.
- **Middleware Layer (`src/middleware/`):**
  Validates incoming Bearer JWT tokens, attaches the decoded user payload (`id`, `rol`) to the Express Request object, and enforces RBAC restrictions.

```
[Client / Frontend]
        |
        v
[Express Routes + Middlewares (JWT, RBAC)]
        |
        v
[Controllers Layer]
        |
        v
[Services Layer]
   |          |
   v          v
[Prisma ORM] [Nodemailer]
   |
   v
[SQLite Database]
```

## 5. Data
- **Database Engine:** SQLite stored locally at `Backend/prisma/dev.db`.
- **Migration Workflow:**
  Migrations are managed declaratively using Prisma Migrate:
  - `npm --prefix Backend run db:migrate` creates and applies migrations.
  - `npm --prefix Backend run db:seed` executes `prisma/seed.ts` to populate default courts and test accounts.
  - `npm --prefix Backend run db:reset` recreates a clean database and runs seed data.
- **Data Models:**
  - `Usuario`: User accounts with hashed passwords and roles (`CLIENTE`, `ADMIN`).
  - `Cancha`: Sports courts with sport type (`FUTBOL`, `TENIS`, `BASQUET`), hourly rate (`precio_hora`), and availability status (`DISPONIBLE`, `MANTENIMIENTO`).
  - `Reserva`: Booking slots associated with a user and court, containing `fecha_inicio`, `fecha_fin`, and status (`PENDIENTE`, `CONFIRMADA`, `CANCELADA`).
  - `Pago`: Financial payment transaction linked 1:1 with a reservation, containing amount (`monto`), payment method (`TARJETA`, `EFECTIVO`), and payment timestamp.
- **Transactions:**
  All multi-step state mutations are executed inside `prisma.$transaction`:
  1. *Reservation creation:* Verifies absence of conflicting active bookings and creates the reservation atomically.
  2. *Payment processing:* Validates reservation eligibility, records payment, and transitions the reservation status to `CONFIRMADA` atomically.

## 6. Cross-cutting rules
- **Booking Interval Collision Detection:**
  A reservation collision occurs if any existing non-cancelled reservation on the same court overlaps with the requested interval $[S_{new}, E_{new})$.
  The canonical interval intersection rule is applied:
  `fecha_inicio < E_{new} AND fecha_fin > S_{new}`
- **Security & Authorization:**
  - Password hashing via `bcryptjs` with salt rounds = 10.
  - Authentication tokens signed via `jsonwebtoken` with 24-hour expiration.
  - Court creation, update, and deletion are restricted to users with `rol === 'ADMIN'` via `requireRole(['ADMIN'])`.
- **Dates and Timezones:**
  Stored in UTC within SQLite via ISO 8601 strings. Display formats for notifications and client receipts are converted to local time (`America/Bogota`).
- **Error Handling:**
  Centralized Express error middleware catches uncaught exceptions and formats standard responses: `{ error: message }` with semantic HTTP status codes (400, 401, 403, 404, 500).

## 7. Integrations
- **Email Dispatch (Nodemailer):**
  - Sends booking confirmation emails with court details, schedule, and calculated price.
  - Dispatched asynchronously after reservation persistence.
  - If SMTP transport fails or credentials are unconfigured, the error is logged and the reservation transaction remains intact.
  - In `test` environments, SMTP verification is disabled to prevent leaking background processes or hanging network sockets.

## 8. Testing strategy
- **Unit Tests (`Backend/src/services/__tests__/`):**
  Test business logic in isolation using Jest. Prisma client and mailer dependencies are mocked.
- **Integration Tests (`Backend/src/integration/`):**
  Execute the full business workflow against a test SQLite database: User Registration -> Court Creation -> Reservation Booking -> Payment Processing.
- **Security Tests (`Backend/src/security/`):**
  Test access control on protected routes, input validation boundaries, SQL injection resilience via ORM parameterization, and sensitive data protection (passwords omitted from responses).
- **Execution:**
  - All tests: `npm --prefix Backend test`
  - Integration only: `npm --prefix Backend run test:integration`
  - Security only: `npm --prefix Backend run test:security`

## 9. Operations
- **Environment Configuration:**
  Configured via `.env` in `Backend/` (and `.env.example` template committed to version control).
  Required variables:
  - `DATABASE_URL`: Connection string for SQLite (`file:./dev.db`).
  - `JWT_SECRET`: Secret key for JWT signing.
  - `PORT`: HTTP port for Express server (default `3000`).
  - `NODE_ENV`: Application environment (`development`, `test`, `production`).
  - `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`: SMTP credentials.
- **Local Ports:**
  - `3000`: Backend REST API.
  - `5173`: Frontend development server.

## 10. Decisions
- **ADR-001: Prisma with SQLite:** Selected for simplicity of local development without external container dependencies. Production environments can swap datasource provider to PostgreSQL without changes to service layer code.
- **ADR-002: Interval Intersection Query:** Replaced flawed multi-condition OR logic with canonical $(S_1 < E_2 \land E_1 > S_2)$ check inside interactive database transaction to prevent double bookings under concurrency.
- **ADR-003: English Standardization:** All architecture, code identifiers, controllers, routes, and comments standardized to English per AI Starter Kit conventions.
