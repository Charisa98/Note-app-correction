const notes = require("../notes");

// Get all notes
exports.getAll = async (req, res, next) => {
  try {
    const all = await notes.getAllNotes();
    res.json(all);
  } catch (err) {
    next(err);
  }
};

// Get note by ID
exports.getById = async (req, res, next) => {
  try {
    const note = await notes.getNoteById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    next(err);
  }
};

// Create new note
exports.create = async (req, res, next) => {
  try {
    const created = await notes.createNote(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// Update (PUT or PATCH)
exports.update = async (req, res, next) => {
  try {
    const updated = await notes.updateNote(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Note not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Delete note
exports.remove = async (req, res, next) => {
  try {
    const ok = await notes.deleteNote(req.params.id);
    if (!ok) return res.status(404).json({ message: "Note not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
