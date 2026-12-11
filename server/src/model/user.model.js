
const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");
const { generateId } = require("../utils/uuidgen");

const createUser = async (body) => {
  const id = generateId(16);

  const query = `
    INSERT INTO users (
      user_id,
      user_name,
      email,
      password,
      role
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    id,
    body.username,
    body.email,
    body.password,
    body.role
  ];

  await dbRun(query, values);

  return await findUserById(id);
};

const findUserByUsername = async (username) => {
  const query = `
    SELECT *
    FROM users
    WHERE user_name = ?
  `;

  return await dbGet(query, [username]);
};

const findUserByEmail = async (email) => {
  const query = `
    SELECT *
    FROM users
    WHERE email = ?
  `;

  return await dbGet(query, [email]);
};

const findUserById = async (id) => {
  const query = `
    SELECT
      user_id,
      user_name,
      email,
      role,
      created_at
    FROM users
    WHERE user_id = ?
  `;

  return await dbGet(query, [id]);
};

const getAllUsers = async () => {
  const query = `
    SELECT
      user_id,
      user_name,
      email,
      role,
      created_at
    FROM users
    ORDER BY created_at DESC
  `;

  return await dbAll(query);
};

module.exports = {
  createUser,
  findUserByUsername,
  findUserByEmail,
  findUserById,
  getAllUsers
};
