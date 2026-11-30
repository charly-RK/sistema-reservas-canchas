# sistema-reservas-canchas

Sports court reservation and payment management platform.

## Tech stack
- **Backend:** Node.js, Express.js 5, TypeScript, Prisma ORM 6, SQLite, Nodemailer, JWT, bcryptjs
- **Frontend:** React 18, Vite, TypeScript, TailwindCSS, Shadcn UI, Axios, React Router
- **Testing:** Jest, ts-jest, Supertest

## Getting started

### Prerequisites
- Node.js v18 or superior
- npm or yarn

### Environment configuration
Copy `.env.example` in `Backend/`:
```bash
cp Backend/.env.example Backend/.env
```

Available environment variables:
- `DATABASE_URL`: SQLite connection path (default: `file:./dev.db`)
- `JWT_SECRET`: Secret key for JWT signing
- `PORT`: Server port (default: `3000`)
- `NODE_ENV`: Application environment (`development`, `test`, `production`)
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`: SMTP email credentials

### Installation
Install dependencies for both services:
```bash
# Backend
npm --prefix Backend install

# Frontend
npm --prefix Frontend install
```

### Database setup and migrations
The SQLite database and seed data are created automatically with Prisma:
```bash
# Apply migrations to create dev.db
npm --prefix Backend run db:migrate

# Optional: Seed initial courts and demo user
npm --prefix Backend run db:seed
```

### Running the application
Start the development servers:
```bash
# Backend API (http://localhost:3000)
npm --prefix Backend run dev

# Frontend Client (http://localhost:5173)
npm --prefix Frontend run dev
```

### Running tests
Execute automated tests in `Backend/`:
```bash
# Run all test suites (unit, security, integration)
npm --prefix Backend test

# Run integration tests only
npm --prefix Backend run test:integration

# Run security tests only
npm --prefix Backend run test:security
```

### Building for production
```bash
npm --prefix Backend run build
npm --prefix Frontend run build
```

## Architecture and conventions
- Detailed architecture and boundaries: [docs/architecture.md](docs/architecture.md)
- Rules and guidelines for developers and AI agents: [AGENTS.md](AGENTS.md)
- Code, identifiers, comments, documentation and commits follow strict English language and zero-emoji conventions.
