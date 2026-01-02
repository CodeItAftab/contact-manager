# Contact Manager

Simple contact manager app (React + Vite frontend, Express + MongoDB backend).

## Features
- Create, list, and delete contacts
- Client-side UI with dialogs and toasts
- Backend REST API with MongoDB persistence

## Tech Stack
- Frontend: React, Vite, Tailwind (shadcn components)
- Backend: Node.js, Express, Mongoose
- DB: MongoDB (local or Atlas)
- Notifications: Sonner

## Prerequisites
- Node.js 18+ and npm
- MongoDB (local) or MongoDB Atlas account

## Repository Layout

- `client/` — React frontend (Vite)
- `server/` — Express backend

## Environment

Create `.env` in the `server/` folder with at least:

```
MONGO_URI=mongodb://localhost:27017
PORT=3000
```

Notes:
- The server is configured to connect to the `contact_manager` database via Mongoose's `dbName` option. Keep `MONGO_URI` as your cluster/host URI (do not include a database name), e.g. `mongodb+srv://user:pass@cluster.mongodb.net` or `mongodb://localhost:27017`.

If you want to run the client against a different server URL, set `VITE_SERVER_URL` in the client environment (Vite reads from `import.meta.env`):

```
VITE_SERVER_URL=http://localhost:3000
```

## Run Locally

1. Install dependencies

```bash
# server
cd server
npm install

# client
cd ../client
npm install
```

2. Start MongoDB (if using local)

- For a local MongoDB server, start the service (platform-specific), or run `mongod`.

3. Start backend and frontend

```bash
# In one terminal: run server
cd server
npm run dev

# In another terminal: run client
cd client
npm run dev
```

Open the client at the address shown by Vite (usually `http://localhost:5173`). The client will call the server `VITE_SERVER_URL + '/api'` (defaults to `http://localhost:3000/api`).

## API Endpoints

- GET `/api/contacts` — list contacts (newest first)
- POST `/api/create` — create contact (body: `{ name, email, phone, message }`)
- DELETE `/api/delete/:id` — delete contact

## Developer Notes

- The backend uses Mongoose timestamps; contacts include `createdAt` and `updatedAt`.
- The frontend uses a `ContactsProvider` context to fetch and manage contacts; new contacts are prepended so newest appear first.
- Sonner `Toaster` is mounted in the React root; toasts are shown on create/delete/fetch errors.

## Troubleshooting

- MongoDB connection errors: ensure `MONGO_URI` is reachable and credentials are correct.
- CORS: server uses `cors`; if client cannot reach server, confirm `VITE_SERVER_URL` and that server port is open.

## Contributing

1. Fork the repo
2. Create a feature branch
3. Add tests (if applicable)
4. Open a PR with a clear description

## License

This project is provided as-is.

---

If you want, I can:

- Start the server/client locally and verify flows
- Add a README section with screenshots or example requests
- Add a Postman/HTTPie collection for the API

Tell me which next step you want.