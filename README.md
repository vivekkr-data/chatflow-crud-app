# ChatFlow — Full-stack CRUD Chat Application

A polished, WhatsApp-inspired messaging interface built with Node.js, Express, MongoDB, Mongoose and EJS. It demonstrates production-minded CRUD patterns, server-side validation, search, reusable views and centralized error handling.

## Highlights

- Complete RESTful CRUD: create, list/show, update and delete messages
- MongoDB persistence with a validated Mongoose schema and timestamps
- Search across sender, recipient and message content
- Responsive, accessible dark interface with empty and error states
- Method override for semantic PUT and DELETE forms
- Centralized 404 and server-error middleware
- Helmet security headers, response compression and request-size limits
- MVC-style routes/controllers with graceful production shutdown
- Automated Mongoose model validation tests
- Seed data for a strong interview demo

## Run locally

1. Install Node.js 18+ and start MongoDB locally.
2. Copy `.env.example` to `.env`.
3. Run `corepack enable`, then `pnpm install`.
4. Run `pnpm seed`.
5. Run `pnpm dev` and open `http://localhost:8080`.
6. Run `pnpm test` to execute the test suite.

## Deploy

Use MongoDB Atlas for the database and Render for the Node.js service. The included `render.yaml` configures the build, start command and health check. Follow [DEPLOYMENT.md](DEPLOYMENT.md) for the complete GitHub upload and deployment steps.

## REST routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/chats` | List and search chats |
| GET | `/chats/new` | New-message form |
| POST | `/chats` | Create a message |
| GET | `/chats/:id` | Open one conversation |
| GET | `/chats/:id/edit` | Edit form |
| PUT | `/chats/:id` | Update a message |
| DELETE | `/chats/:id` | Delete a message |

## Interview talking points

1. **MVC separation:** data rules live in the model, request logic in controllers, route definitions in routers, and presentation in EJS views.
2. **Validation:** Mongoose is the final source of truth; failed submissions retain user input and display field-level errors.
3. **REST semantics:** browser forms use method-override so update and delete remain true PUT/DELETE routes.
4. **Reliability:** missing documents and unknown routes become typed errors handled by one final middleware.
5. **Scalability:** the schema has a text index and the route layer can later move into controllers/routers without changing views.

## Next production upgrades

Authentication, Socket.IO real-time delivery, pagination, rate limiting, tests, and cloud image/file storage would be the next deliberate steps.
