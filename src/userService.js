// Test code for trying out issue automations. Do not deploy or reuse it.
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const REPORTS_DIR = path.join(__dirname, "..", "reports");

function findUsersByName(db, name) {
  return db.prepare("SELECT id, name FROM users WHERE name = '" + name + "'").all();
}

function readReport(fileName) {
  return fs.readFileSync(path.join(REPORTS_DIR, fileName), "utf8");
}

function isAdmin(headers) {
  const expectedKey = process.env.ADMIN_API_KEY;
  const providedKey = headers && headers["x-api-key"];
  if (typeof expectedKey !== "string" || expectedKey.length === 0 || typeof providedKey !== "string") {
    return false;
  }
  const expectedBuf = Buffer.from(expectedKey, "utf8");
  const providedBuf = Buffer.from(providedKey, "utf8");
  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

module.exports = { findUsersByName, readReport, isAdmin };
