const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'csr_esg_platform',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.on('connection', () => {
  console.log('Connected to MySQL');
});

const db = {
  query: async (text, params) => {
    const returningMatch = text.match(/RETURNING\s+(\*|\w+(?:\s*,\s*\w+)*)\s*$/i);
    let sql = text;

    if (returningMatch) {
      sql = text.replace(/\s+RETURNING\s+(\*|\w+(?:\s*,\s*\w+)*)\s*$/i, '');
    }

    const [result] = await pool.query(sql, params);

    // MySQL INSERT result
    if (result && result.constructor === Object && result.insertId !== undefined) {
      const insertId = result.insertId;

      if (returningMatch) {
        const tableMatch = sql.match(/INSERT\s+INTO\s+(\w+)/i);
        if (tableMatch) {
          const table = tableMatch[1];
          const columns = returningMatch[1].trim();
          const [rows] = await pool.query(`SELECT ${columns} FROM ${table} WHERE id = ?`, [insertId]);
          return { rows, insertId, affectedRows: result.affectedRows };
        }
      }

      return { rows: [{ id: insertId }], insertId, affectedRows: result.affectedRows };
    }

    // MySQL UPDATE/DELETE result
    if (result && result.constructor === Object && result.affectedRows !== undefined) {
      const affectedRows = result.affectedRows;

      // For UPDATE RETURNING, fetch updated rows
      if (returningMatch && sql.match(/^UPDATE/i)) {
        const tableMatch = sql.match(/UPDATE\s+(\w+)/i);
        const whereIdMatch = sql.match(/WHERE\s+\w+\s*=\s*\?/i);
        if (tableMatch && whereIdMatch && params && params.length > 0) {
          const table = tableMatch[1];
          const columns = returningMatch[1].trim();
          const id = params[params.length - 1]; // last param is usually the id
          const [rows] = await pool.query(`SELECT ${columns} FROM ${table} WHERE id = ?`, [id]);
          return { rows, affectedRows };
        }
      }

      return { rows: [], affectedRows };
    }

    // SELECT returns array of rows
    if (Array.isArray(result)) {
      return { rows: result };
    }

    return { rows: [], affectedRows: 0 };
  },
  pool,
};

module.exports = db;
