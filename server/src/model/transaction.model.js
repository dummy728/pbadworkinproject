
const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");

/**
 * Create a new rental transaction
 * @param {Object} body - { userId, vehicleId, rentDate, returnDate, status }
 * @returns {Promise<Object>} - newly created transaction
 */
const createNewTransaction = async (body) => {
  const query = `
    INSERT INTO transactions
    (user_id, vehicle_id, rent_date, return_date, status)
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    body.userId,
    body.vehicleId,
    body.rentDate,
    body.returnDate ?? null,
    body.status ?? "PENDING",
  ];

  const result = await dbRun(query, values);

  return await dbGet(
    `SELECT * FROM transactions WHERE id = ?`,
    [result.lastID]
  );
};


/**
 * Retrieve all transactions
 * @returns {Promise<Array>}
 */
const viewAllTransactions = async () => {
  const query = `
    SELECT
      t.*,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM transactions t
    JOIN vehicles v ON t.vehicle_id = v.id
    ORDER BY t.created_at DESC
  `;

  return await dbAll(query);
};


/**
 * Retrieve transactions by user ID
 * @param {number} userId
 * @returns {Promise<Array>}
 */
const viewMyTransactions = async (userId) => {
  const query = `
    SELECT
      t.id,
      t.user_id AS userId,
      t.vehicle_id AS vehicleId,
      t.rent_date AS rentDate,
      t.return_date AS returnDate,
      t.status,
      t.created_at AS createdAt,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM transactions t
    JOIN vehicles v ON t.vehicle_id = v.id
    WHERE t.user_id = ?
    ORDER BY t.created_at DESC
  `;

  return await dbAll(query, [userId]);
};


/**
 * Retrieve a single transaction by ID
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
const viewSingleTransaction = async (id) => {
  const query = `
    SELECT
      t.*,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM transactions t
    JOIN vehicles v ON t.vehicle_id = v.id
    WHERE t.id = ?
  `;

  return await dbGet(query, [id]);
};


/**
 * Update an existing transaction
 * @param {number} id
 * @param {Object} body
 * @returns {Promise<Object|null>}
 */
const editTransaction = async (id, body) => {
  const query = `
    UPDATE transactions
    SET rent_date = ?,
        return_date = ?,
        status = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  const values = [
    body.rentDate,
    body.returnDate ?? null,
    body.status,
    id,
  ];

  const result = await dbRun(query, values);

  if (result.changes === 0) {
    return null;
  }

  return await viewSingleTransaction(id);
};


/**
 * Delete a transaction
 * @param {number} id
 * @returns {Promise<boolean>}
 */
const deleteTransaction = async (id) => {
  const query = `
    DELETE FROM transactions
    WHERE id = ?
  `;

  const result = await dbRun(query, [id]);

  return result.changes > 0;
};


module.exports = {
  createNewTransaction,
  viewAllTransactions,
  viewMyTransactions,
  viewSingleTransaction,
  editTransaction,
  deleteTransaction,
};
