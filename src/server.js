// Test code for trying out issue automations. Do not deploy or reuse it.
const http = require("node:http");
const { DatabaseSync } = require("node:sqlite");
const { greet } = require("./greet");
const { findUsersByName, readReport, isAdmin } = require("./userService");

function createDatabase() {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT)");
  db.exec(
    "INSERT INTO users (name, email) VALUES ('Asha', 'asha@example.com'), ('Ben', 'ben@example.com')"
  );
  return db;
}

function createServer(db = createDatabase()) {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    try {
      if (url.pathname === "/greet") {
        res.end(greet(url.searchParams.get("name")));
      } else if (url.pathname === "/users") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(findUsersByName(db, url.searchParams.get("name"))));
      } else if (url.pathname === "/reports") {
        if (!isAdmin(req.headers)) {
          res.statusCode = 403;
          res.end("Forbidden");
          return;
        }
        res.end(readReport(url.searchParams.get("file")));
      } else {
        res.statusCode = 404;
        res.end("Not found");
      }
    } catch (error) {
      res.statusCode = 500;
      res.end("Request failed");
    }
  });
}

if (require.main === module) {
  createServer().listen(3000, "127.0.0.1", () => {
    console.log("Listening on http://127.0.0.1:3000");
  });
}

module.exports = { createServer };
