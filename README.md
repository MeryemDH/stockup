# StockUp dashboard

This is the repository for the **StockUp dashboard** backend application built with **NestJS** and **Prisma**.

---

## Useful links

- [Git Repository](https://github.com/StockUp-tn-2026/stockup-backend.git)

---

## Prerequisites

| Requirement           | Summary                                  |
| --------------------- | ---------------------------------------- |
| Node.js (>= 22.15.0)  | Server runtime for JavaScript/TypeScript |
| pnpm (>= 10.x)        | Package manager                          |
| PostgreSQL / Supabase | Database for storing application data    |

---

## Requirements

### Node.js

```
$ sudo apt-get update
$ curl-sL https://deb.nodesource.com/setup_22.x |sudo-Ebash-
$ sudo apt install nodejs
$ node-v
v22.15.0
$ npm-v
10.9.2
```

### pnpm

```
$ curl-fsSL https://get.pnpm.io/install.sh |sh-
$ exportPNPM_HOME="$HOME/.local/share/pnpm"
$ exportPATH="$PNPM_HOME:$PATH"
$ sudo apt update
$ sudo apt install pnpm
$ pnpm--version
10.12.4
```

---

## Technologies

- Backend framework: **NestJS**
- ORM: **Prisma** (PostgreSQL/Supabase)
- Database: PostgreSQL / Supabase
- Language: TypeScript
- Validation: **class-validator**, **class-transformer**
- Environment management: **@nestjs/config**, multi-env support
- Testing: **Jest**
- Linting & Formatting: **ESLint**, **Prettier**

---

## Getting Started 🚀

Clone this repository:

```
$ git clone https://github.com/StockUp-tn-2026/stockup-backend.git
$ cd stockup-backend
```

Install dependencies:

```
$ pnpm install
```

---

## Setup environments

Copy the `.env` file and configure your environment variables:

```
$ cp .env.development
$ cp .env.production
```

Edit `.env.development` or `.env.production` according to your environment:

```
NODE_ENV=xxxxxxxxxx
PORT=xxxxxxxxxx
DATABASE_URL=xxxxxxxxxx

```

> Make sure your `DATABASE_URL` points to your PostgreSQL or Supabase instance.

---

## Prisma setup

Generate Prisma client:

```
$ pnpm prisma generate
```

Run migrations:

```
$ pnpm prisma migrate dev--name init
```

Open Prisma Studio (optional):

```
$ pnpm prisma studio
```

---

## Running the application

### Development

```
$ pnpm run start:dev
```

### Production

```
$ pnpm run build
$ pnpm run start:prod
```

---

## Scripts

| Script       | Description                          |
| ------------ | ------------------------------------ |
| `build`      | Build the NestJS app                 |
| `format`     | Format code with Prettier            |
| `start`      | Start the app                        |
| `start:dev`  | Start in development mode with watch |
| `start:prod` | Start production app                 |
| `lint`       | Run ESLint and auto-fix issues       |
| `test`       | Run Jest tests                       |
| `test:watch` | Run Jest in watch mode               |
| `test:cov`   | Run Jest with coverage               |
| `test:e2e`   | Run end-to-end tests                 |

---

## Folder structure

- `src`: This folder is the main container of all the code inside your backend application.
  - `main.ts`: Entry point of your NestJS application.
  - `app.module.ts`: Root module that imports all other modules.
  - `config`: Configuration management.
    - `database.config.ts`: Provides database configuration using environment variables.
  - `prisma`: Prisma ORM files.
    - `schema.prisma`: Database schema and model definitions.
    - `migrations`: Folder containing all Prisma migration files.
  - `database`: Database module and service.
    - `database.module.ts`: Provides `DatabaseService` and controller to the app.
    - `database.service.ts`: Connects PrismaClient with PostgreSQL/Supabase.
    - `database.controller.ts`: Controller for database-related endpoints.
  - `common`: Shared utilities for the application.
    - `guards`: Contains authentication and authorization guards (e.g., `jwt-auth.guard.ts`, `roles.guard.ts`).
    - `decorators`: Custom decorators like `roles.decorator.ts` and `current-user.decorator.ts`.
    - `interceptors`: Global interceptors for logging and response formatting.
    - `pipes`: Custom pipes, e.g., `validation.pipe.ts`.
    - `filters`: Exception filters like `http-exception.filter.ts`.
    - `errors`: Centralized error handling, error codes and exceptions.
    - `dto`: Shared Data Transfer Objects used across modules.
  - `auth`: Authentication module.
    - `auth.module.ts`, `auth.controller.ts`, `auth.service.ts`, `dto/` folder with DTOs.
  - `users`: Users module.
    - `users.module.ts`, `users.controller.ts`, `users.service.ts`, `dto/` folder with DTOs for creating/updating users.
  - `utils`: Enums, constants, and types used throughout the application.

  ---

## 🐳 Docker / Local Setup with Docker Compose

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Setup

1. Create your local environment file
   cp .env.example .env.development
   # Fill in your values in .env.development

2. Start the full stack
   docker compose up --build

3. Validate the API is running
   curl http://localhost:3000/api/v1/health
   # Expected: {"status":"ok","info":{},"error":{},"details":{}}

### Services

| Service  | URL                                 |
|----------|-------------------------------------|
| API      | http://localhost:3000/api/v1        |
| Health   | http://localhost:3000/api/v1/health |
| Database | localhost:5432                      |

### Useful Docker Commands

| Command                                      | Description                  |
|----------------------------------------------|------------------------------|
| `docker compose up --build`                  | Start and build all services |
| `docker compose down`                        | Stop all services            |
| `docker compose logs -f`                     | Follow logs                  |
| `docker compose exec api npx prisma migrate deploy --schema prisma/schema.prisma` | Run migrations |

---
## 🐳 Local Development with Docker

### Prerequisites
- Docker Desktop installed
- Git cloned both repos side by side:
```
  Documents/
  ├── stockup-backend/
  └── stockup-frontend/
```

### Run the full stack
```bash
# From stockup-backend directory
docker compose up -d --build
```

### Services
| Service | URL |
|---------|-----|
| Backend API | http://localhost:3000/api/v1 |
| Frontend | http://localhost:80 |
| PostgreSQL | localhost:5432 |

### Stop the stack
```bash
docker compose down
```

### Reset the database
```bash
docker compose down -v
docker compose up -d --build
```