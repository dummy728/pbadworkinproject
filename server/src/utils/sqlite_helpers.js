
const sqlite3 = require('sqlite3').verbose();
const { db, dbPath } = require('../config/database');

const dbRun = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) reject(err);
      else resolve({
        lastID: this.lastID,
        changes: this.changes
      });
    });
  });

const dbGet = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });

const dbAll = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

// Execute a group of queries in one transaction
const dbTransaction = async (callback) => {
  const transactionDb = new sqlite3.Database(dbPath);

  try {
    await new Promise((resolve, reject) => {
      transactionDb.run('PRAGMA foreign_keys = ON', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    await new Promise((resolve, reject) => {
      transactionDb.run('BEGIN IMMEDIATE', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    const tx = {
      run: (query, params = []) =>
        new Promise((resolve, reject) => {
          transactionDb.run(query, params, function (err) {
            if (err) reject(err);
            else resolve({
              lastID: this.lastID,
              changes: this.changes
            });
          });
        }),

      get: (query, params = []) =>
        new Promise((resolve, reject) => {
          transactionDb.get(query, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
          });
        })
    };

    const result = await callback(tx);

    await new Promise((resolve, reject) => {
      transactionDb.run('COMMIT', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    return result;
  } catch (error) {
    await new Promise((resolve) => {
      transactionDb.run('ROLLBACK', () => resolve());
    });

    throw error;
  } finally {
    await new Promise((resolve) => {
      transactionDb.close(() => resolve());
    });
  }
};

module.exports = {
  dbRun,
  dbGet,
  dbAll,
  dbTransaction
};
