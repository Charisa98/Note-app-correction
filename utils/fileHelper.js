const fs = require("fs").promises;
const path = require("path");

// Simplified: Automatically ensures directory exists and creates file if missing
async function ensureFile(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  try {
    await fs.readFile(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf8");
  }
}

// Reads JSON file (no redundant try/catch)
async function readJSON(filePath) {
  await ensureFile(filePath);
  const data = await fs.readFile(filePath, "utf8");
  return JSON.parse(data || "[]");
}

// Writes JSON file safely
async function writeJSON(filePath, obj) {
  const tmp = filePath + ".tmp";
  await ensureFile(filePath);
  await fs.writeFile(tmp, JSON.stringify(obj, null, 2), "utf8");
  await fs.rename(tmp, filePath);
}

module.exports = { readJSON, writeJSON };
