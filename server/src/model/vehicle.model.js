const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");
const { generateId } = require("../utils/uuidgen");

/**
 * Insert kendaraan baru
 * @param {Object} body - { plateNumber, brand, model, status, officerNote }
 * @returns {Promise<Object>} - data yang baru dibuat
 */

const createNewVehicle = async (body) => {
  const id = generateId(8);
  const query = `
    INSERT INTO vehicles
    (vehicle_id, plate_number, brand, model, status, officer_note, image_path)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    id,
    body.plateNumber,
    body.brand,
    body.model,
    body.status,
    body.officerNote ?? null,
    body.imagePath ?? null,
  ];

  const result = await dbRun(query, values);

  return await dbGet(
    `SELECT * FROM vehicles WHERE vehicle_id = ?`,
    [result.lastID]
  );
};


/**
 * Retrieve all vehicles
 * @returns {Promise<Array>}
 */
const viewAllVehicles = async () => {
  const query = `SELECT * FROM vehicles`;

  return await dbAll(query);
};

/**
 * Retrieve a single vehicle by ID
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
const viewSingleVehicles = async (id) => {
  const query = `SELECT * FROM vehicles WHERE vehicle_id = ?`;

  return await dbGet(query, [id]);
};

/**
 * Update an existing vehicle
 * @param {number} id
 * @param {Object} body
 * @returns {Promise<Object|null>}
 */

const editVehicle = async (id, body) => {
  const query = `
    UPDATE vehicles
    SET plate_number = ?,
        brand = ?,
        model = ?,
        status = ?,
        officer_note = ?,
        image_path = COALESCE(?, image_path)
    WHERE id = ?
  `;

  const values = [
    body.plateNumber,
    body.brand,
    body.model,
    body.status,
    body.officerNote ?? null,
    body.imagePath ?? null,
    id,
  ];

  const result = await dbRun(query, values);

  if (result.changes === 0) {
    return null;
  }

  return await dbGet(
    `SELECT * FROM vehicles WHERE vehicle_id = ?`,
    [id]
  );
};


/**
 * Delete a vehicle
 * @param {number} id
 * @returns {Promise<boolean>}
 */
const deleteVehicle = async (id) => {
  const query = `DELETE FROM vehicles WHERE vehicle_id = ?`;

  const result = await dbRun(query, [id]);

  return result.changes > 0;
};

module.exports = {
  createNewVehicle,
  viewAllVehicles,
  viewSingleVehicles,
  editVehicle,
  deleteVehicle,
};
