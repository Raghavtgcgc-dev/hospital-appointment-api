# Hospital Appointment API

A RESTful backend API for managing hospital patients, doctors,
and appointments using Node.js, Express, TypeScript, Prisma,
and PostgreSQL.

## Features

- Patient management
- Doctor management
- Appointment booking
- Appointment status updates
- CRUD operations
- Relational database management
- Database connection and CRUD testing

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL

## Project Structure

```text
hospital-appointment-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── lib/
│   │   └── prisma.ts
│   ├── patients.ts
│   ├── doctors.ts
│   └── appointments.ts
├── server.ts
├── test-db.ts
├── test-crud.ts
├── prisma7.config.ts
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example`.
4. Configure your PostgreSQL database connection.
5. Generate the Prisma Client:

```bash
npx prisma generate
```

6. For a new empty development database, create the tables:

```bash
npx prisma db push
```

7. Start the server:

```bash
npx tsx server.ts
```

The API runs at http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API health check |
| GET | /patients | Get all patients |
| GET | /patients/:id | Get patient by ID |
| GET | /doctors | Get all doctors |
| GET | /doctors/:id | Get doctor by ID |
| GET | /appointments | Get all appointments |
| GET | /appointments/:id | Get appointment by ID |

## Testing

Database connection test:

```bash
npx tsx test-db.ts
```

CRUD operations test:

```bash
npx tsx test-crud.ts
```

TypeScript validation:

```bash
npx tsc --noEmit
```

## Author

Raghav

## Project Status

Functional backend prototype for educational purposes.
Not intended for production use with real patient data.
