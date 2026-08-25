# Simple API Example (Frontend + Backend)

A minimal notes app that shows how a frontend and backend talk to each other
using an API — including saving (POST) and retrieving (GET) data.

## What's inside

- `server.js` — the backend. A small Express server with a REST API.
- `public/index.html` — the frontend. A single HTML page with JavaScript that calls the API.
- `package.json` — lists the dependencies needed to run the backend.

## How to run it

1. Make sure you have [Node.js](https://nodejs.org) installed.
2. Open a terminal in this folder and install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```
4. Open your browser to:
   ```
   http://localhost:3000
   ```

You'll see a notes app. Type something and click Save — it sends the data to
the backend. Refresh the page — the backend sends it back. That round trip
is the whole idea of a save/retrieve API.

## The API routes (the "menu" the frontend can order from)

| Method | Route             | What it does           |
|--------|-------------------|-------------------------|
| GET    | `/api/notes`      | Retrieve all notes      |
| POST   | `/api/notes`      | Save a new note         |
| DELETE | `/api/notes/:id`  | Delete a note by its id |

## Important: this example uses in-memory storage

`notes` is just a JavaScript array inside `server.js`. That means:
- It works great for learning and testing.
- **Data disappears every time you restart the server.**

## Next step: a real database

When you're ready to make data persist permanently, replace the `notes` array
with a real database, for example:
- **SQLite** — simplest, stores data in a single file, great for learning
- **MongoDB** — stores data as JSON-like documents
- **PostgreSQL / MySQL** — traditional relational databases
- **Supabase / Firebase** — hosted databases with almost no setup

The API routes (`GET`, `POST`, `DELETE`) would stay exactly the same — you'd
just change what happens *inside* them (reading/writing to a database instead
of an array).
