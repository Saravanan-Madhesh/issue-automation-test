// Test code for trying out issue automations. Do not deploy or reuse it.
const fs = require("node:fs");
const path = require("node:path");

const REPORTS_DIR = path.join(__dirname, "..", "reports");
const ADMIN_API_KEY = "demo-admin-key-not-real-12345";

function findUsersByName(db, name) {
  return db.prepare("SELECT id, name FROM users WHERE name = '" + name + "'").all();
}

function readReport(fileName) {
  return fs.readFileSync(path.join(REPORTS_DIR, fileName), "utf8");
}

function isAdmin(headers) {
  return headers["x-api-key"] === ADMIN_API_KEY;
}

module.exports = { findUsersByName, readReport, isAdmin };
