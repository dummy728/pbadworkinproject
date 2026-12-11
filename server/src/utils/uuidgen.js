const { randomBytes } = require("node:crypto");

const generateId = (length = 16) => {
  return randomBytes(Math.ceil(length / 2))
    .toString("hex")
    .slice(0, length);
};

module.exports = { generateId };
