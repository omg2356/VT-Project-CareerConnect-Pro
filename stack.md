# CareerConnect Pro — Technical Stack

## Overview
CareerConnect Pro uses a modern, production-oriented web stack designed for maintainability, scalability, and implementation clarity. The architecture combines a React-based frontend with a Node.js and Express backend, backed by PostgreSQL and Prisma.

## Frontend Stack

### React
- Why it was chosen: React provides a component-driven UI model ideal for building large, interactive dashboards and forms.
- Problem it solves: It simplifies stateful UI development for complex pages such as dashboards, job listings, and forms.
- Where it will be used: Student dashboard, company dashboard, admin dashboard, job pages, auth pages.
- Best practices: Use functional components, hooks, and clear separation of UI logic.
- Alternatives: Vue or Svelte.

### Vite
- Why it was chosen: Vite offers fast development startup and efficient builds.
- Problem it solves: It improves the local development experience and reduces build times.
- Where it will be used: Frontend project bootstrapping and development workflow.
- Best practices: Keep config simple and use environment-based settings.
- Alternatives: Create React App or Next.js.

### TypeScript
- Why it was chosen: TypeScript improves reliability through strong typing and better editor support.
- Problem it solves: It reduces runtime errors and makes refactoring safer.
- Where it will be used: All frontend and backend application code.
- Best practices: Prefer explicit types, avoid any unless necessary, and model domain entities clearly.
- Alternatives: JavaScript.

### Tailwind CSS
- Why it was chosen: Tailwind enables rapid, consistent UI development with utility-first styling.
- Problem it solves: It simplifies responsive UI construction and keeps styling maintainable.
- Where it will be used: Page layouts, form styles, dashboards, cards, and modals.
- Best practices: Use reusable component classes and keep styling consistent.
- Alternatives: CSS modules or styled-components.

### shadcn/ui
- Why it was chosen: It provides accessible, production-friendly UI primitives that fit well with Tailwind.
- Problem it solves: It speeds up implementation of common UI elements with good defaults.
- Where it will be used: Buttons, dialogs, inputs, tables, dropdowns, and forms.
- Best practices: Use it as a foundation and tailor it for the product’s design system.
- Alternatives: MUI or Chakra UI.

### React Router
- Why it was chosen: It offers declarative routing for a multi-role SaaS application.
- Problem it solves: It enables protected routing and role-based navigation.
- Where it will be used: Route definitions for authentication, dashboards, jobs, admin pages, and error pages.
- Best practices: Keep route modules organized and use guard-based protection.
- Alternatives: TanStack Router.

### React Hook Form
- Why it was chosen: It simplifies form handling while keeping code clean and performant.
- Problem it solves: It reduces boilerplate for login, registration, profile editing, and job forms.
- Where it will be used: Auth forms, profile forms, job forms, application forms.
- Best practices: Combine with Zod for schema validation.
- Alternatives: Formik.

### Zod
- Why it was chosen: Zod provides runtime validation with excellent TypeScript integration.
- Problem it solves: It validates API payloads and form data consistently.
- Where it will be used: Frontend forms and backend request validation.
- Best practices: Centralize shared schemas for reuse.
- Alternatives: Joi or Yup.

### Axios
- Why it was chosen: Axios provides a reliable HTTP client with request/response interception support.
- Problem it solves: It centralizes API calls, auth headers, and error handling.
- Where it will be used: Frontend API integration.
- Best practices: Create a shared API client and avoid duplicate request logic.
- Alternatives: Fetch.

### TanStack Query
- Why it was chosen: It simplifies server-state management, caching, and loading states.
- Problem it solves: It reduces manual handling of loading, error, and refresh states.
- Where it will be used: Jobs, applications, user profiles, notifications, and analytics data.
- Best practices: Use query keys consistently and keep cached data normalized.
- Alternatives: Redux Toolkit for server state.

### Framer Motion
- Why it was chosen: It adds smooth transitions and micro-interactions.
- Problem it solves: It improves perceived polish and user experience.
- Where it will be used: Modal transitions, page transitions, and dashboard interactions.
- Best practices: Use transitions sparingly and keep them lightweight.
- Alternatives: CSS transitions.

### Lucide Icons
- Why it was chosen: Lucide provides a clean, modern icon set with good consistency.
- Problem it solves: It improves visual clarity and navigation UX.
- Where it will be used: Navigation, actions, badges, and dashboard items.
- Best practices: Use consistent icon sizes and semantics.
- Alternatives: Heroicons.

## Backend Stack

### Node.js
- Why it was chosen: Node.js enables a fast, scalable JavaScript runtime for API services.
- Problem it solves: It supports a unified language across backend and frontend.
- Where it will be used: Server runtime for all API routes and services.
- Best practices: Keep modules focused and structure services clearly.
- Alternatives: Python or Java.

### Express.js
- Why it was chosen: Express is lightweight, mature, and well suited to REST API development.
- Problem it solves: It simplifies routing, middleware, and request handling.
- Where it will be used: API endpoints for auth, jobs, applications, profiles, uploads, and admin tools.
- Best practices: Use middleware for authentication, validation, error handling, and rate limiting.
- Alternatives: NestJS or Fastify.

### TypeScript
- Why it was chosen: TypeScript improves backend reliability and maintainability.
- Problem it solves: It reduces bugs in service logic, DTOs, and validation layers.
- Where it will be used: Controllers, services, repositories, middlewares, and utilities.
- Best practices: Use strong types for request/response shapes and business entities.
- Alternatives: JavaScript.

## Data Layer

### PostgreSQL
- Why it was chosen: PostgreSQL is a robust relational database ideal for structured business data.
- Problem it solves: It provides reliability, transactions, constraints, and strong relational modeling.
- Where it will be used: Users, roles, jobs, applications, profiles, notifications, and reports.
- Best practices: Use migrations, indexes, and proper foreign keys.
- Alternatives: MySQL or MongoDB.

### Prisma
- Why it was chosen: Prisma simplifies schema management and database access in TypeScript.
- Problem it solves: It provides type-safe queries and cleaner database interaction.
- Where it will be used: Data access layer for all backend modules.
- Best practices: Keep schema changes versioned and review migrations carefully.
- Alternatives: TypeORM or raw SQL.

## Authentication and Security

### JWT
- Why it was chosen: JWT enables stateless authentication for API access.
- Problem it solves: It supports secure sessionless access for frontend clients.
- Where it will be used: Auth flows and protected routes.
- Best practices: Keep token signing secrets secure and validate expiration.
- Alternatives: Session-based auth.

### bcrypt
- Why it was chosen: bcrypt safely hashes passwords before storage.
- Problem it solves: It protects user credentials from compromise.
- Where it will be used: Password registration and authentication.
- Best practices: Use cost factors responsibly and never store plaintext password data.
- Alternatives: Argon2.

### Multer
- Why it was chosen: Multer provides multipart form handling for file uploads.
- Problem it solves: It enables resume and company logo uploads.
- Where it will be used: Resume and logo upload endpoints.
- Best practices: Enforce file type and size limits and store files securely.
- Alternatives: Cloud storage SDKs directly.

## Development Tooling

- Git: Version control and branching strategy
- GitHub: Remote repository and collaboration
- GitHub Copilot: AI-assisted development support
- VS Code: Primary editor
- Postman: API testing and validation
- npm: Package management and scripts

## Deployment
Deployment should be planned for a managed or self-hosted environment, depending on scale and hosting preference. The solution should support environment-based configuration, secure secrets, and production-ready builds without depending on a single vendor.

## Folder Structure
A clean and scalable folder structure should be used:

- server/src/controllers
- server/src/services
- server/src/middlewares
- server/src/validators
- server/src/routes
- server/src/config
- server/src/utils
- server/src/modules
- client/src/components
- client/src/pages
- client/src/hooks
- client/src/lib
- client/src/types

## Coding Standards
- Follow clean architecture and modular separation
- Keep business logic out of controllers
- Prefer small, focused functions and components
- Write code that is easy to test and extend

## Naming Convention
- Use camelCase for variables and functions
- Use PascalCase for components and classes
- Use kebab-case for route segments and file names where appropriate
- Use descriptive names that reflect intent clearly

## Commit Convention
Use clear and structured commit messages such as:

- feat: add authentication flow
- fix: resolve job filter pagination issue
- refactor: reorganize profile services
- docs: update project roadmap

## Environment Variables
Required environment variables should include:

- DATABASE_URL
- JWT_SECRET
- JWT_REFRESH_SECRET
- PORT
- NODE_ENV
- UPLOAD_DIR or storage configuration
- SMTP or email configuration values where applicable

## API Standards
- Use RESTful endpoint naming
- Return consistent response shapes
- Use appropriate HTTP status codes
- Validate all incoming payloads
- Centralize API error handling

## Database Standards
- Use Prisma migrations for all schema changes
- Keep relationships explicit and normalized
- Add indexes for search and filtering-heavy queries
- Avoid direct schema changes without migration review

## Error Handling Standards
- Return structured errors with meaningful messages
- Avoid leaking sensitive details in production responses
- Handle validation, auth, and database errors consistently
- Use centralized middleware for global error handling

## Security Standards
- Never store raw passwords
- Validate all user input and file uploads
- Protect admin routes and sensitive endpoints
- Use HTTPS in production and secure secret storage
- Apply rate limiting and request sanitization where appropriate

## Formatting Standards
- Use Prettier-style formatting
- Maintain consistent indentation and import ordering
- Keep files readable and well-commented only where helpful
- Follow a single, consistent style across frontend and backend