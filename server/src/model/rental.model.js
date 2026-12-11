const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");
const { randomUUID } = require("node:crypto");

/**
 * Create a new rental request
 * @param {Object} body - { userId, vehicleId, rentDate, returnDate, status }
 * @returns {Promise<Object>}
 */
const createNewRental = async (body) => {
  const id  = randomUUID();
  const query = `
    INSERT INTO rentals
    (rent_car_id, user_id, vehicle_id, rent_date, return_date, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    id,
    body.userId,
    body.vehicleId,
    body.rentDate,
    body.returnDate ?? null,
    body.status ?? "PENDING",
  ];

  const result = await dbRun(query, values);

  return await viewSingleRental(result.lastID);
};


/**
 * Retrieve all rental requests
 * @returns {Promise<Array>}
 */
const viewAllRentals = async () => {
  const query = `
    SELECT
      r.rent_car_id,
      r.user_id AS userId,
      r.vehicle_id AS vehicleId,
      r.rent_date AS rentDate,
      r.return_date AS returnDate,
      r.status,
      r.created_at AS createdAt,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM rentals r
    JOIN vehicles v ON r.vehicle_id = v.vehicle_id
    ORDER BY r.created_at DESC
  `;

  return await dbAll(query);
};


/**
 * Retrieve rentals belonging to a specific user
 * @param {number} userId
 * @returns {Promise<Array>}
 */
const viewMyRentals = async (userId) => {
  const query = `
    SELECT
      r.rent_car_id,
      r.user_id AS userId,
      r.vehicle_id AS vehicleId,
      r.rent_date AS rentDate,
      r.return_date AS returnDate,
      r.status,
      r.created_at AS createdAt,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM rentals r
    JOIN vehicles v ON r.vehicle_id = v.vehicle_id
    WHERE r.user_id = ?
    ORDER BY r.created_at DESC
  `;

  return await dbAll(query, [userId]);
};


/**
 * Retrieve a single rental by ID
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
const viewSingleRental = async (id) => {
  const query = `
    SELECT
      r.rent_car_id,
      r.user_id AS userId,
      r.vehicle_id AS vehicleId,
      r.rent_date AS rentDate,
      r.return_date AS returnDate,
      r.status,
      r.created_at AS createdAt,
      r.updated_at AS updatedAt,
      v.plate_number AS plateNumber,
      v.brand,
      v.model,
      v.brand || ' ' || v.model AS vehicleName
    FROM rentals r
    JOIN vehicles v ON r.vehicle_id = v.vehicle_id
    WHERE r.rent_car_id = ?
  `;

  return await dbGet(query, [id]);
};


/**
 * Update an existing rental
 * @param {number} id
 * @param {Object} body
 * @returns {Promise<Object|null>}
 */
const editRental = async (id, body) => {
  const query = `
    UPDATE rentals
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

  return await viewSingleRental(id);
};


/**
 * Delete a rental
 * @param {number} id
 * @returns {Promise<boolean>}
 */
const deleteRental = async (id) => {
  const query = `DELETE FROM rentals WHERE rent_car_id = ?`;

  const result = await dbRun(query, [id]);

  return result.changes > 0;
};


module.exports = {
  createNewRental,
  viewAllRentals,
  viewMyRentals,
  viewSingleRental,
  editRental,
  deleteRental,
};