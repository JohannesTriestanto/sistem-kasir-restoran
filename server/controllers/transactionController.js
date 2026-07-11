const pool = require("../config/db");
const Transaction = require("../models/transactionModel");

// GET ALL
exports.getTransactions = async (req, res) => {
  try {
    const data = await Transaction.getAllTransactions();

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// GET DETAIL
exports.getTransaction = async (req, res) => {
  try {
    const data = await Transaction.getTransactionById(
      req.params.id
    );

    if (!data) {
      return res.status(404).json({
        message: "Transaksi tidak ditemukan",
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// CREATE TRANSACTION
exports.createTransaction = async (req, res) => {
  const client = await pool.connect();

  try {
    const { items, bayar } = req.body;

    await client.query("BEGIN");

    let total = 0;

    const detailItems = [];

    for (const item of items) {
      const menuResult = await client.query(
        `
        SELECT *
        FROM menus
        WHERE id = $1
        `,
        [item.menu_id]
      );

      const menu = menuResult.rows[0];

      if (!menu) {
        throw new Error(
          `Menu ID ${item.menu_id} tidak ditemukan`
        );
      }

      if (menu.stok < item.qty) {
        throw new Error(
          `Stok ${menu.nama_menu} tidak mencukupi`
        );
      }

      const subtotal =
        Number(menu.harga) * Number(item.qty);

      total += subtotal;

      detailItems.push({
        menu_id: menu.id,
        qty: item.qty,
        harga: menu.harga,
        subtotal,
      });
    }

    const kembalian = bayar - total;

    if (kembalian < 0) {
      throw new Error(
        "Nominal pembayaran kurang"
      );
    }

    const transactionResult =
      await client.query(
        `
        INSERT INTO transactions
        (
          total,
          bayar,
          kembalian
        )
        VALUES ($1,$2,$3)
        RETURNING *
        `,
        [total, bayar, kembalian]
      );

    const transaction =
      transactionResult.rows[0];

    for (const item of detailItems) {
      await client.query(
        `
        INSERT INTO transaction_details
        (
          transaction_id,
          menu_id,
          qty,
          harga,
          subtotal
        )
        VALUES ($1,$2,$3,$4,$5)
        `,
        [
          transaction.id,
          item.menu_id,
          item.qty,
          item.harga,
          item.subtotal,
        ]
      );

      await client.query(
        `
        UPDATE menus
        SET stok = stok - $1
        WHERE id = $2
        `,
        [item.qty, item.menu_id]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Transaksi berhasil",
      transaction_id: transaction.id,
      total,
      bayar,
      kembalian,
    });
  } catch (err) {
    await client.query("ROLLBACK");

    res.status(500).json({
      message: err.message,
    });
  } finally {
    client.release();
  }
};

// DELETE
exports.deleteTransaction = async (
  req,
  res
) => {
  try {
    const data =
      await Transaction.deleteTransaction(
        req.params.id
      );

    if (!data) {
      return res.status(404).json({
        message: "Transaksi tidak ditemukan",
      });
    }

    res.json({
      message: "Transaksi berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};