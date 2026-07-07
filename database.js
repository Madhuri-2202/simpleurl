const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const databaseFolder = path.join(__dirname, "database");
const databasePath = path.join(databaseFolder, "urls.db");
let db;

// Create the SQLite database file and urls table if needed.
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(databaseFolder)) {
      fs.mkdirSync(databaseFolder, { recursive: true });
    }

    db = new sqlite3.Database(databasePath, (err) => {
      if (err) {
        return reject(err);
      }

      db.run(
        `CREATE TABLE IF NOT EXISTS urls (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          original_url TEXT NOT NULL,
          short_code TEXT NOT NULL UNIQUE
        )`,
        (createErr) => {
          if (createErr) {
            return reject(createErr);
          }
          resolve();
        }
      );
    });
  });
}

// Access the initialized SQLite database connection.
function getDatabase() {
  if (!db) {
    throw new Error("Database has not been initialized. Call initializeDatabase() first.");
  }
  return db;
}

module.exports = {
  initializeDatabase,
  getDatabase,
};
