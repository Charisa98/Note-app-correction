const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const notesRouter = require("./routes/notesRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev")); // ✅ Cleaner and more configurable logging

// Root route
app.get("/", (req, res) => res.json({ message: "Welcome to my Notes API" }));

// Notes API routes
app.use("/api/notes", notesRouter);

// Handle 404 routes
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
