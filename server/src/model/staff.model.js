
const { dbRun, dbGet, dbAll } = require("../utils/sqlite_helpers");
const { generateId } = require("../utils/uuidgen");

const createStaff = async (body) => {
  const id = generateId(16);

  const query = `
    INSERT INTO staff (
      staff_id,
      user_id,
      full_name,
      phone_number,
      address,
      position
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    id,
    body.userId,
    body.fullName,
    body.phoneNumber || null,
    body.address || null,
    body.position || null
  ];

  await dbRun(query, values);

  return await findStaffById(id);
};

const findStaffById = async (id) => {
  const query = `
    SELECT
      s.*,
      u.user_name,
      u.email,
      u.role
    FROM staff s
    JOIN users u ON s.user_id = u.user_id
    WHERE s.staff_id = ?
  `;

  return await dbGet(query, [id]);
};

const findStaffByUserId = async (userId) => {
  const query = `
    SELECT *
    FROM staff
    WHERE user_id = ?
  `;

  return await dbGet(query, [userId]);
};

const getAllStaff = async () => {
  const query = `
    SELECT
      s.staff_id,
      s.user_id,
      s.full_name,
      s.phone_number,
      s.address,
      s.position,
      s.created_at,
      u.user_name,
      u.email,
      u.role
    FROM staff s
    JOIN users u ON s.user_id = u.user_id
    ORDER BY s.created_at DESC
  `;

  return await dbAll(query);
};

const updateStaff = async (id, body) => {
  const query = `
    UPDATE staff
    SET
      full_name = ?,
      phone_number = ?,
      address = ?,
      position = ?
    WHERE staff_id = ?
  `;

  await dbRun(query, [
    body.fullName,
    body.phoneNumber || null,
    body.address || null,
    body.position || null,
    id
  ]);

  return await findStaffById(id);
};

module.exports = {
  createStaff,
  findStaffById,
  findStaffByUserId,
  getAllStaff,
  updateStaff
};
