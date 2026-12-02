# Library Management System API

A NestJS + Prisma + PostgreSQL REST API for managing a library catalog with JWT authentication and Role-Based Access Control (`PATRON` and `LIBRARIAN`).

## Setup Instructions

1. `cd api && npm install`
2. Copy `.env.example` to `.env` and configure `DATABASE_URL` and `JWT_SECRET`
3. Run migrations: `npx prisma migrate dev --name init`
4. Seed initial data (4 genres, 16 books, librarian & patron accounts): `npx prisma db seed`
5. Start server: `npm run start:dev`

## Schema Design & Trade-Offs

- **Normalized Relational Schema**: `Genre` has a one-to-many relationship with `Book` (`onDelete: Restrict` prevents deleting genres that still hold books). `User` and `Book` link through `Review`.
- **Relational (PostgreSQL) vs. Document Database**: PostgreSQL enforces referential integrity (`genreId` foreign keys), strict unique constraints (`isbn`, `email`), and ACID transactions—critical when tracking `totalCopies` and `availableCopies` during future book checkouts—whereas a document database would require manual application-level consistency checks.
