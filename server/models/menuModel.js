const pool = require("../config/db");

// Ambil semua menu + kategori
const getAllMenus = async () => {
  const result = await pool.query(`
    SELECT
      m.*,
      c.nama_kategori
    FROM menus m
    JOIN categories c
      ON m.category_id = c.id
    ORDER BY m.id ASC
  `);

  return result.rows;
};

// Ambil menu berdasarkan ID
const getMenuById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      m.*,
      c.nama_kategori
    FROM menus m
    JOIN categories c
      ON m.category_id = c.id
    WHERE m.id = $1
    `,
    [id]
  );

  return result.rows[0];
};

// Tambah menu
const createMenu = async (
  category_id,
  nama_menu,
  harga,
  stok,
  gambar,
  deskripsi
) => {
  const result = await pool.query(
    `
    INSERT INTO menus
    (
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi
    )
    VALUES ($1,$2,$3,$4,$5,$6)
    RETURNING *
    `,
    [
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi,
    ]
  );

  return result.rows[0];
};

// Update menu
const updateMenu = async (
  id,
  category_id,
  nama_menu,
  harga,
  stok,
  gambar,
  deskripsi
) => {
  const result = await pool.query(
    `
    UPDATE menus
    SET
      category_id = $1,
      nama_menu = $2,
      harga = $3,
      stok = $4,
      gambar = $5,
      deskripsi = $6
    WHERE id = $7
    RETURNING *
    `,
    [
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi,
      id,
    ]
  );

  return result.rows[0];
};

// Hapus menu
const deleteMenu = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM menus
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  getAllMenus,
  getMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
};