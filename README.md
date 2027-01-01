# Commerce Core

<p align="center">
  <img src="./banner-commerce-core.png" alt="Commerce Core — Kings Brew, Castle Kitchen, Trade Hub, Byte Burger and Quantum Mart" width="100%">
</p>

<p align="center">
  <strong>5 Commerce Backend APIs • Shared Architecture • NestJS + Prisma + PostgreSQL</strong>
</p>

---

## Overview

**Commerce Core** provides five independently runnable APIs for coffee shops, restaurants, online marketplaces, burger shops and retail stores. Each API exposes its own catalog and uses the same ordering workflow.

Customers can search a catalog, save favorites, manage a cart, check out, record a payment and review products. Administrators manage catalog data and update order and payment statuses. The APIs share a PostgreSQL schema and use `APP_TYPE` to scope catalog records to each domain.

For forums, social posts, HR, libraries and warehouse inventory, see [Operations Core](https://github.com/PrivateStack-TownHall/operations-core). Reusable starter projects are available in [API Core Templates](https://github.com/PrivateStack-TownHall/api-core_templates).

---

## Applications

| Directory | Reference App | Domain | `APP_TYPE` | Domain Catalog Endpoints |
| --- | --- | --- | --- | --- |
| [`kings-brew/`](./kings-brew) | Kings Brew API (`kings-brew-api`) | Coffee Ordering Platform | `COFFEE` | `/coffees`, `/coffee-categories`, `/coffee-images` |
| [`castle-kitchen/`](./castle-kitchen) | Castle Kitchen API (`castle-kitchen-api`) | Steak & Restaurant Ordering Platform | `RESTAURANT` | `/menu`, `/menu-categories`, `/menu-images` |
| [`trade-hub/`](./trade-hub) | Trade Hub API (`trade-hub-api`) | E-Commerce Marketplace | `ECOMMERCE` | `/catalog`, `/catalog-categories`, `/catalog-images` |
| [`byte-burger/`](./byte-burger) | Byte Burger API (`byte-burger-api`) | Burger & Food Ordering Platform | `BURGER` | `/burgers`, `/burger-categories`, `/burger-images` |
| [`quantum-mart/`](./quantum-mart) | Quantum Mart API (`quantum-mart-api`) | Retail & Mart E-Commerce Platform | `MART` | `/inventory`, `/inventory-categories`, `/inventory-images` |

Each app defaults to `PORT=3000` (override via `.env` when running multiple apps concurrently) and serves interactive **Swagger UI** at `http://localhost:<PORT>/api`.

---

## Shared Architecture & Features

- **Framework & Stack:** NestJS 11, TypeScript, Express, Prisma ORM 6, PostgreSQL (`pg`), Jest (25 unit specs + 1 e2e spec per app), ESLint, Prettier.
- **Authentication & RBAC:** JWT Bearer authentication (`@nestjs/jwt`, `passport-jwt`), `bcrypt` password hashing, and role-based access control (`ADMIN` / `CUSTOMER`) via `RolesGuard` and `@Roles()`.
- **Core Commerce Workflows:**
  - Auth: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
  - Catalog: browse categories, products and images. Use `search`, `categoryId`, `page` and `limit` to filter and paginate results.
  - Shopping: manage `/favorites` and `/cart`, then submit `POST /orders/checkout` to create an order from the current cart.
  - Orders and payments: read `/orders`, record a payment at `/payments` and submit product reviews at `/reviews`. Administrators can update statuses and inspect `/order-status-history`.
  - Audit records: `/audit-logs`.
- **Observability & Public Read Endpoints:**
  - `GET /health`, `GET /stats`, `GET /activities`, `GET /monitoring`
  - Read-only `/public/cart`, `/public/favorites`, `/public/orders`, `/public/order-status-history`, `/public/payments`
- **Standardized API Responses & Validation:**
  - Global `ValidationPipe` (`whitelist: true`, `transform: true`, `forbidNonWhitelisted: true`) and CORS enabled.
  - Global `ResponseInterceptor` returns `{ "success": true, ... }` and normalizes Prisma `Decimal` values into JSON numbers.
  - Global `HttpExceptionFilter` returns `{ "success": false, "statusCode": ..., "path": ..., "timestamp": ..., "error": ..., "message": ... }`.

---

## Database Architecture & Automatic Fallback

All five applications share an identical **12-model** `prisma/schema.prisma` targeting a dedicated `commerce_core` PostgreSQL database (separate from `operations-core`):

`User`, `Category`, `Product`, `ProductImage`, `Favorite`, `CartItem`, `Order`, `OrderItem`, `Payment`, `Review`, `OrderStatusHistory`, `AuditLog`.

- `Category` and `Product` records are partitioned across apps using the `AppType` enum (`COFFEE`, `RESTAURANT`, `ECOMMERCE`, `BURGER`, `MART`).
- **Neon-to-Local Fallback:** Both runtime startup (`resolveDatabaseUrl`) and database npm scripts (`scripts/with-db-fallback.mjs`) attempt to connect to `DATABASE_URL` (Neon PostgreSQL) first and automatically fall back to `LOCAL_DATABASE_URL` (`postgresql://postgres:admin@localhost:1000/commerce_core`) when Neon is unconfigured or unreachable.

---

## Getting Started

### Prerequisites

- Node.js 20 or later and npm
- PostgreSQL (Neon or local PostgreSQL on port `1000` for fallback)

### Run an Application

```bash
# 1. Enter one of the app directories
cd kings-brew   # or castle-kitchen, trade-hub, byte-burger, quantum-mart

# 2. Install dependencies (postinstall runs prisma generate)
npm install

# 3. Configure environment variables
cp .env.example .env
# Set DATABASE_URL (Neon) and/or LOCAL_DATABASE_URL, JWT_SECRET, APP_NAME, APP_TYPE, and optional PORT

# 4. Create database (if needed), apply migrations, and seed sample data
npm run db:create
npm run db:migrate:deploy   # or: npm run db:migrate
npm run db:seed

# 5. Start the development server
npm run start:dev
```

Open Swagger UI at `http://localhost:3000/api` (or your configured `PORT`).

### Environment Variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Primary PostgreSQL connection string (Neon, dedicated to `commerce_core`) |
| `LOCAL_DATABASE_URL` | Fallback local PostgreSQL URL (default: `postgresql://postgres:admin@localhost:1000/commerce_core`) |
| `JWT_SECRET` | Secret used to sign and verify JWT access tokens |
| `APP_NAME` | Application name identifier (e.g. `Kings-Brew-API`) |
| `APP_TYPE` | Domain scope (`COFFEE`, `RESTAURANT`, `ECOMMERCE`, `BURGER`, `MART`) |
| `PORT` | Optional HTTP port (defaults to `3000`) |

---

## Seeded Demo Accounts

For a disposable development database, running `npm run db:seed` populates sample categories, products, images, and users (default password for all seeded accounts: `123`):

| App | Admin Account(s) | Sample Customer Account(s) |
| --- | --- | --- |
| `kings-brew` | `admin@kingsbrew.com`, `manager@kingsbrew.com` | `john@example.com`, `emma@example.com`, `david@example.com`, `sophia@example.com`, `michael@example.com` |
| `castle-kitchen` | *(uses shared `User` table admins if seeded)* | `liam.osullivan@castlekitchen.com`, `aoife.murphy@castlekitchen.com` |
| `trade-hub` | `oliver.harrison@tradehub.com` | `ethan.parker@tradehub.com`, `sophia.bennett@tradehub.com` |
| `byte-burger` | *(uses shared `User` table admins if seeded)* | `louis.dubois@byteburger.com`, `gabriel.moreau@byteburger.com`, `arthur.laurent@byteburger.com`, `jules.bernard@byteburger.com`, `hugo.lefevre@byteburger.com` |
| `quantum-mart` | `jason.wong@quantummart.com`, `michelle.chan@quantummart.com` | `ryan.lee@quantummart.com`, `emily.lau@quantummart.com`, `kevin.ng@quantummart.com`, `samantha.ho@quantummart.com`, `daniel.cheung@quantummart.com` |

---

## Common Scripts

Run inside any app directory:

| Command | Description |
| --- | --- |
| `npm run start:dev` | Start in watch mode for development |
| `npm run build` | Run `prisma generate` and compile with Nest CLI |
| `npm run start:prod` | Run compiled production build (`node dist/src/main`) |
| `npm run db:create` | Create the target database (Neon or local fallback) |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Run `prisma migrate dev` with DB fallback |
| `npm run db:migrate:deploy` | Run `prisma migrate deploy` with DB fallback |
| `npm run db:seed` | Run `prisma/seed.ts` with DB fallback |
| `npm run db:studio` | Open Prisma Studio with DB fallback |
| `npm run db:reset` | Reset migrations and database with DB fallback |
| `npm run test` | Run Jest unit tests |
| `npm run test:cov` | Run unit tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run format` | Format `src/` and `test/` with Prettier |

---

## Repository Structure

```text
commerce-core/
├── byte-burger/        # Burger ordering API (APP_TYPE=BURGER)
├── castle-kitchen/     # Restaurant ordering API (APP_TYPE=RESTAURANT)
├── kings-brew/         # Coffee ordering API (APP_TYPE=COFFEE)
├── quantum-mart/       # Retail mart e-commerce API (APP_TYPE=MART)
├── trade-hub/          # E-commerce marketplace API (APP_TYPE=ECOMMERCE)
├── banner-commerce-core.png
└── README.md
```
