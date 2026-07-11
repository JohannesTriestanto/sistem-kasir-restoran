const Menu = require("../models/menuModel");

// GET
exports.getMenus = async (req, res) => {
  try {
    const menus = await Menu.getAllMenus();

    res.json(menus);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// GET BY ID
exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.getMenuById(
      req.params.id
    );

    if (!menu) {
      return res.status(404).json({
        message: "Menu tidak ditemukan",
      });
    }

    res.json(menu);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// POST
exports.createMenu = async (req, res) => {
  try {
    const {
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi,
    } = req.body;

    const menu = await Menu.createMenu(
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi
    );

    res.status(201).json(menu);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// PUT
exports.updateMenu = async (req, res) => {
  try {
    const {
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi,
    } = req.body;

    const menu = await Menu.updateMenu(
      req.params.id,
      category_id,
      nama_menu,
      harga,
      stok,
      gambar,
      deskripsi
    );

    if (!menu) {
      return res.status(404).json({
        message: "Menu tidak ditemukan",
      });
    }

    res.json(menu);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE
exports.deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.deleteMenu(
      req.params.id
    );

    if (!menu) {
      return res.status(404).json({
        message: "Menu tidak ditemukan",
      });
    }

    res.json({
      message: "Menu berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};