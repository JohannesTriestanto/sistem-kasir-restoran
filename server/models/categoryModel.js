const pool = require("../config/db");

// Ambil semua kategori
const getAllCategories = async () => {
  const result = await pool.query(
    "SELECT * FROM categories ORDER BY id ASC"
  );
  return result.rows;
};

// Ambil kategori berdasarkan ID
const getCategoryById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

// Tambah kategori
const createCategory = async (nama_kategori) => {
  const result = await pool.query(
    "INSERT INTO categories (nama_kategori) VALUES ($1) RETURNING *",
    [nama_kategori]
  );
  return result.rows[0];
};

// Update kategori
const updateCategory = async (id, nama_kategori) => {
  const result = await pool.query(
    "UPDATE categories SET nama_kategori=$1 WHERE id=$2 RETURNING *",
    [nama_kategori, id]
  );
  return result.rows[0];
};

// Hapus kategori
const deleteCategory = async (id) => {
  await pool.query(
    "DELETE FROM categories WHERE id=$1",
    [id]
  );
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};