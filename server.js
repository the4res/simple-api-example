// server.js
// A tiny backend API using Express.
// It stores "notes" in memory (a simple array) — restarting the server clears the data.
// Swap the array for a real database (e.g. SQLite, MongoDB, Postgres) when you're ready.

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());          // allows your frontend (on a different port/origin) to call this API
app.use(express.json());  // lets us read JSON sent in requests
app.use(express.static('public')); // serves the frontend files in /public

// Our "database" — just an array in memory for this example
let notes = [
  { id: 1, text: 'Buy milk' },
  { id: 2, text: 'Learn how APIs work' }
];
let nextId = 3;

// ----- API ROUTES -----

// GET /api/notes  -> retrieve all saved notes
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

// POST /api/notes -> save a new note
// Expects JSON body like: { "text": "Walk the dog" }
app.post('/api/notes', (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Note text is required' });
  }

  const newNote = { id: nextId++, text };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// DELETE /api/notes/:id -> delete a note by id
app.delete('/api/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  notes = notes.filter(note => note.id !== id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
