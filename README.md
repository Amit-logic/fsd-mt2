# Campus Lost and Found Portal

## Live project

**[Open Campus Lost and Found on Render](https://campus-lost-and-found-sw8t.onrender.com/)**

A React and Vite application with an Express and MongoDB API for reporting, browsing, and managing campus lost and found items.

## Local development

Use Node.js 22 or later and a MongoDB instance.

1. Run `npm ci --prefix backend` and `npm ci --prefix frontend`.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` to your MongoDB connection string. Keep this file private.
3. Run `npm start --prefix backend` in one terminal.
4. Run `npm run dev --prefix frontend` in another and open the address printed by Vite.

The Vite development server proxies API requests to port 5000. If you use a different backend address, set `VITE_API_URL` in `frontend/.env`.

## Production and Render

Run `npm run build` followed by `npm start` to serve the built frontend and API from the same process. The server uses Render's `PORT` when provided.

The included `render.yaml` defines a web service. Connect this repository to Render and set the secret `MONGO_URI` in the service environment. Ensure your MongoDB network rules allow connections from the service. The `/health` endpoint reports process health and connection state. The `/ready` endpoint returns 200 only when the database is connected and the configured user can read the items collection.

The database user needs the `readWrite` role on `CampusLostFoundDB` to create, update, and delete reports.

For Atlas, open the Render service's **Connect** menu and find its outbound IP ranges. Add those ranges to the Atlas project's **Network Access** list. Render may share these ranges with other services, so use the listed ranges and keep database authentication enabled. Check the Render logs for connection errors.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/dashboard` | Report statistics |
| GET | `/api/items` | List reports |
| POST | `/api/items` | Create a report |
| GET | `/api/items/:id` | Read a report |
| PUT | `/api/items/:id` | Update a report |
| DELETE | `/api/items/:id` | Delete a report |

Reports are stored in the `items` collection of `CampusLostFoundDB`.
