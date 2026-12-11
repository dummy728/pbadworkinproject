
const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");
const { generateId } = require("../utils/uuidgen");

const createCustomer = async (body) => {
  const id = generateId(16);

  const query = `
    INSERT INTO customers (
      customer_id,
      user_id,
      full_name,
      phone_number,
      address
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    id,
    body.userId,
    body.fullName,
    body.phoneNumber,
    body.address || null
  ];

  await dbRun(query, values);

  return await findCustomerById(id);
};

const findCustomerById = async (id) => {
  const query = `
    SELECT *
    FROM customers
    WHERE customer_id = ?
  `;

  return await dbGet(query, [id]);
};

const findCustomerByUserId = async (userId) => {
  const query = `
    SELECT *
    FROM customers
    WHERE user_id = ?
  `;

  return await dbGet(query, [userId]);
};

const getAllCustomers = async () => {
  const query = `
    SELECT
      c.customer_id,
      c.user_id,
      c.full_name,
      c.phone_number,
      c.address,
      c.created_at,
      u.user_name,
      u.email
    FROM customers c
    JOIN users u ON c.user_id = u.user_id
    ORDER BY c.created_at DESC
  `;

  return await dbAll(query);
};

const updateCustomer = async (id, body) => {
  const query = `
    UPDATE customers
    SET
      full_name = ?,
      phone_number = ?,
      address = ?
    WHERE customer_id = ?
  `;

  await dbRun(query, [
    body.fullName,
    body.phoneNumber,
    body.address || null,
    id
  ]);

  return await findCustomerById(id);
};

module.exports = {
  createCustomer,
  findCustomerById,
  findCustomerByUserId,
  getAllCustomers,
  updateCustomer
};
