const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");

/**
 * Reads and parses a JSON data file from the /data directory.
 * @param {string} filename - The name of the data file (e.g., 'products.json').
 * @param {any} [defaultValue=[]] - The default value to return if the file is empty, doesn't exist, or has an error.
 * @returns {any} The parsed JSON data or the default value.
 */
const readData = (filename, defaultValue = []) => {
  const filePath = path.join(dataDir, filename);
  try {
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    const fileContent = fs.readFileSync(filePath, "utf8");
    // Handle empty file case by returning the default value
    return fileContent ? JSON.parse(fileContent) : defaultValue;
  } catch (err) {
    console.error(`Error reading data file ${filename}:`, err);
    return defaultValue; // Return default value on error to prevent crashes
  }
};

/**
 * Writes data to a JSON file in the /data directory.
 * @param {string} filename - The name of the data file (e.g., 'users.json').
 * @param {any} data - The JavaScript object/array to write.
 */
const writeData = (filename, data) => {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

module.exports = { readData, writeData };
