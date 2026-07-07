const express = require("express");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");
const urlRoutes = require("./routes/urlRoutes");
const { initializeDatabase } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and JSON payload parsing for API requests.
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Serve the frontend from the public directory.
app.use(express.static(path.join(__dirname, "public")));

// Register URL routes for shortening and redirecting.
app.use("/", urlRoutes);

// Handle missing routes with a JSON 404 response.
app.use((req, res) => {
  res.status(404).json({ error: "Resource not found." });
});

// Central error handler for unexpected server issues.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error. Please try again later." });
});

// Initialize SQLite database before starting the server.
initializeDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  });
