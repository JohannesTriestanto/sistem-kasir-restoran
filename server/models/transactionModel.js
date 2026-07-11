const pool = require("../config/db");

// Semua transaksi
const getAllTransactions = async () => {
  const result = await pool.query(`
    SELECT *
    FROM transactions
    ORDER BY id DESC
  `);

  return result.rows;
};

// Detail transaksi
const getTransactionById = async (id) => {
  const transaction = await pool.query(
    `
    SELECT *
    FROM transactions
    WHERE id = $1
    `,
    [id]
  );

  if (transaction.rows.length === 0) {
    return null;
  }

  const details = await pool.query(
    `
    SELECT
      td.*,
      m.nama_menu
    FROM transaction_details td
    JOIN menus m
      ON td.menu_id = m.id
    WHERE td.transaction_id = $1
    `,
    [id]
  );

  return {
    ...transaction.rows[0],
    items: details.rows,
  };
};

// Hapus transaksi
const deleteTransaction = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM transactions
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  getAllTransactions,
  getTransactionById,
  deleteTransaction,
};