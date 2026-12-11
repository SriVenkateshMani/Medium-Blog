
# Medium — Full-Stack Blogging Platform

A modern, serverless blogging platform inspired by Medium, built with
React, TypeScript, Hono, and PostgreSQL.

The project focuses on type-safe development, reusable components,
serverless architecture, and shared validation across the frontend
and backend.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS v4 |
| Routing | React Router |
| Backend | Hono, TypeScript |
| Database | PostgreSQL, Supabase |
| ORM | Prisma |
| Connection Pooling | Supavisor |
| Authentication | JWT |
| Validation | Zod |
| Infrastructure | Cloudflare Workers |
| Package Management | npm |

## Features

### Backend

- RESTful API architecture
- User registration and authentication
- JWT-based authentication middleware
- Blog creation, updates, and retrieval
- Runtime request validation using Zod
- PostgreSQL database integration using Prisma
- Database connection pooling for serverless workloads
- Serverless deployment on Cloudflare Workers

### Frontend

- React and TypeScript-based architecture
- Client-side routing using React Router
- Tailwind CSS v4 styling
- Reusable authentication and UI components
- Signup and signin pages
- Shared TypeScript types between frontend and backend

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|HTTP / REST| B[Cloudflare Workers]
    B --> C[Hono API]
    C --> D[JWT Authentication]
    C --> E[Zod Validation]
    C --> F[Prisma ORM]
    F --> G[Supavisor Connection Pooler]
    G --> H[(PostgreSQL)]
    I[Shared npm Package] -.-> A
    I -.-> C
```

## Project Structure

```text
MEDIUM-BLOG/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── routes/
│   │   ├── db.ts
│   │   └── index.ts
│   ├── wrangler.jsonc
│   └── package.json
│
├── common/
│   ├── src/
│   │   └── index.ts
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── vite.config.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

## Engineering Decisions

### Serverless Backend

Hono and Cloudflare Workers provide a lightweight backend
architecture without requiring a continuously running application
server.

### Shared Validation and Type Safety

A standalone npm package contains reusable Zod schemas and inferred
TypeScript types, reducing duplication and maintaining consistent
data contracts across application layers.

Package:

https://www.npmjs.com/package/@srivenkateshmani/medium-common

### Database Connection Pooling

Supavisor provides connection pooling between serverless functions
and PostgreSQL, helping manage database connections efficiently
under concurrent workloads.

### Reusable Frontend Components

The frontend uses reusable React components, client-side routing,
and Tailwind CSS utility classes to maintain a modular and
consistent UI architecture.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/user/signup` | Register a user |
| POST | `/api/v1/user/signin` | Authenticate a user |

### Blogs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/blog` | Create a blog |
| PUT | `/api/v1/blog` | Update a blog |
| GET | `/api/v1/blog/:id` | Retrieve a specific blog |
| GET | `/api/v1/blog/bulk` | Retrieve blogs |

Blog endpoints require JWT authentication.

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL or Supabase account
- Cloudflare account for deployment

### Backend Setup

```bash
cd backend
npm install
```

Configure the required environment variables:

```env
DATABASE_URL=your_pooled_database_url
DIRECT_URL=your_direct_database_url
JWT_SECRET=your_jwt_secret
```

Generate the Prisma client:

```bash
npx prisma generate
```

Start the development server:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs locally at:

http://localhost:5173

### Shared Package

```bash
npm install @srivenkateshmani/medium-common
```

## Deployment

The backend is deployed using Cloudflare Workers.

API base URL:

https://medium-backend.sri-dev.workers.dev

To deploy the backend:

```bash
cd backend
npm run deploy
```

## Development Roadmap

- [x] Backend project setup
- [x] PostgreSQL and Prisma integration
- [x] Database connection pooling
- [x] JWT authentication
- [x] Blog APIs
- [x] Zod request validation
- [x] Shared npm package
- [x] Serverless backend deployment
- [x] React frontend setup
- [x] Tailwind CSS integration
- [x] Client-side routing
- [ ] Frontend authentication integration
- [ ] Blog feed
- [ ] Individual blog page
- [ ] Blog editor
- [ ] Password hashing and security hardening
- [ ] Pagination
- [ ] Automated testing
- [ ] Frontend deployment
- [ ] CI/CD pipeline

## Project Status

Currently under active development.

This project is a hands-on exploration of modern full-stack
engineering, serverless infrastructure, type-safe APIs, and
scalable application architecture.

The application is a learning project and is not yet intended
for production use.

## Author

Sri Venkatesha Mani Narayanan
