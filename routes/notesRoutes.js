const express = require("express");
const router = express.Router();
const controller = require("../controllers/notesController");
const validateNote = require("../middleware/validation");

// Full CRUD routes
router.get("/", controller.getAll);
router.post("/", validateNote, controller.create);
router.get("/:id", controller.getById);
router.put("/:id", validateNote, controller.update);

// ✅ PATCH for partial updates
router.patch("/:id", validateNote, controller.update);

router.delete("/:id", controller.remove);

module.exports = router;
