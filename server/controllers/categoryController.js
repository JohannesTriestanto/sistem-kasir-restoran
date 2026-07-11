const Category = require("../models/categoryModel");

// GET
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
exports.getCategory = async (req, res) => {
  try {
    const category = await Category.getCategoryById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Kategori tidak ditemukan",
      });
    }

    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST
exports.createCategory = async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    const category = await Category.createCategory(nama_kategori);

    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT
exports.updateCategory = async (req, res) => {
  try {
    const { nama_kategori } = req.body;

    const category = await Category.updateCategory(
      req.params.id,
      nama_kategori
    );

    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  try {
    await Category.deleteCategory(req.params.id);

    res.json({
      message: "Kategori berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};