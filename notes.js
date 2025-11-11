const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("./utils/fileHelper");

const DATA_PATH = path.join(__dirname, "data", "notes.json");

async function getAllNotes() {
  const notes = await readJSON(DATA_PATH);
  return notes;
}

async function getNoteById(id) {
  const notes = await readJSON(DATA_PATH);
  return notes.find((n) => n.id === id) || null;
}

async function createNote({ title, content, tags = [] }) {
  const notes = await readJSON(DATA_PATH);
  const now = new Date().toISOString();
  const note = {
    id: uuidv4(),
    title,
    content,
    tags,
    createdAt: now,
    updatedAt: now,
  };
  notes.push(note);
  await writeJSON(DATA_PATH, notes);
  return note;
}

async function updateNote(id, updates) {
  const notes = await readJSON(DATA_PATH);
  const idx = notes.findIndex((n) => n.id === id);
  if (idx === -1) return null;
  const note = notes[idx];
  const updated = {
    ...note,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  notes[idx] = updated;
  await writeJSON(DATA_PATH, notes);
  return updated;
}

async function deleteNote(id) {
  const notes = await readJSON(DATA_PATH);
  const idx = notes.findIndex((n) => n.id === id);
  if (idx === -1) return false;
  notes.splice(idx, 1);
  await writeJSON(DATA_PATH, notes);
  return true;
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
