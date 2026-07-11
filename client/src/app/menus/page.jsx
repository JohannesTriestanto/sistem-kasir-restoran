"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import MainLayout from "@/components/layout/MainLayout";

import {
  Plus,
  Search,
  RefreshCw,
  Utensils,
  Image as ImageIcon,
} from "lucide-react";

import "./menus.css";

export default function MenusPage() {
  /* ========================================
     API ENDPOINT
  ======================================== */

  const API_MENU = "http://localhost:5000/api/menus";
  const API_CATEGORY = "http://localhost:5000/api/categories";

  /* ========================================
     MENU STATE
  ======================================== */

  const [menus, setMenus] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ========================================
     SEARCH
  ======================================== */

  const [search, setSearch] = useState("");

  /* ========================================
     MODAL
  ======================================== */

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  /* ========================================
     FORM
  ======================================== */

  const [formData, setFormData] = useState({
    nama_menu: "",
    category_id: "",
    harga: "",
    stok: "",
    gambar: "",
    deskripsi: "",
  });

  /* ========================================
     PAGINATION
  ======================================== */

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  /* ========================================
     FETCH CATEGORY
  ======================================== */

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(API_CATEGORY);

      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch Category Error :", err);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Kategori gagal dimuat.",
        confirmButtonColor: "#2563eb",
      });
    }
  };

  /* ========================================
     FETCH MENU
  ======================================== */

  const fetchMenus = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(API_MENU);

      setMenus(Array.isArray(data) ? data : []);

      setError("");
    } catch (err) {
      console.error("Fetch Menu Error :", err);

      setMenus([]);

      setError("Gagal mengambil data menu.");
    } finally {
      setLoading(false);
    }
  };

  /* ========================================
     INITIAL LOAD
  ======================================== */

  useEffect(() => {
    fetchMenus();
    fetchCategories();
  }, []);

    /* ========================================
     SEARCH FILTER
  ======================================== */

  const filteredMenus = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return menus;

    return menus.filter((menu) => {
      const namaMenu = (menu.nama_menu || "").toLowerCase();
      const namaKategori = (menu.nama_kategori || "").toLowerCase();
      const deskripsi = (menu.deskripsi || "").toLowerCase();

      return (
        namaMenu.includes(keyword) ||
        namaKategori.includes(keyword) ||
        deskripsi.includes(keyword)
      );
    });
  }, [menus, search]);

  /* ========================================
     RESET PAGE SAAT SEARCH BERUBAH
  ======================================== */

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  /* ========================================
     PAGINATION
  ======================================== */

  const totalPages = useMemo(() => {
    return Math.max(
      1,
      Math.ceil(filteredMenus.length / itemsPerPage)
    );
  }, [filteredMenus]);

  const startIndex = useMemo(() => {
    return (currentPage - 1) * itemsPerPage;
  }, [currentPage]);

  const currentMenus = useMemo(() => {
    return filteredMenus.slice(
      startIndex,
      startIndex + itemsPerPage
    );
  }, [filteredMenus, startIndex]);

  /* ========================================
     FORMAT RUPIAH
  ======================================== */

  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(Number(value || 0));
  };

  /* ========================================
     RESET FORM
  ======================================== */

  const resetForm = () => {
    setFormData({
      nama_menu: "",
      category_id: "",
      harga: "",
      stok: "",
      gambar: "",
      deskripsi: "",
    });

    setSelectedId(null);
    setIsEdit(false);
  };

  /* ========================================
     REFRESH DATA
  ======================================== */

  const refreshData = async () => {
    await Promise.all([
      fetchMenus(),
      fetchCategories(),
    ]);
  };

    /* ========================================
     HANDLE INPUT
  ======================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ========================================
     VALIDATION
  ======================================== */

  const validateForm = () => {
    if (!formData.nama_menu.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Nama menu wajib diisi.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    if (!String(formData.category_id).trim()) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Silakan pilih kategori menu.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    if (!formData.harga || Number(formData.harga) <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Harga menu harus lebih dari 0.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    if (
      formData.stok === "" ||
      Number(formData.stok) < 0
    ) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Stok menu tidak valid.",
        confirmButtonColor: "#2563eb",
      });
      return false;
    }

    return true;
  };

  /* ========================================
     OPEN CREATE MODAL
  ======================================== */

  const openCreateModal = () => {
    resetForm();

    setShowModal(true);
  };

  /* ========================================
     OPEN EDIT MODAL
  ======================================== */

  const openEditModal = (menu) => {
    if (!menu) return;

    setIsEdit(true);

    setSelectedId(menu.id);

    setFormData({
      nama_menu: menu.nama_menu ?? "",
      category_id: String(menu.category_id ?? ""),
      harga: menu.harga ?? "",
      stok: menu.stok ?? "",
      gambar: menu.gambar ?? "",
      deskripsi: menu.deskripsi ?? "",
    });

    setShowModal(true);
  };

  /* ========================================
     CLOSE MODAL
  ======================================== */

  const closeModal = () => {
    setShowModal(false);

    resetForm();
  };

    /* ========================================
     CREATE MENU
  ======================================== */

  const createMenu = async () => {
    if (!validateForm()) return;

    try {
      await axios.post(API_MENU, {
        ...formData,
        category_id: Number(formData.category_id),
        harga: Number(formData.harga),
        stok: Number(formData.stok),
      });

      await Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Menu berhasil ditambahkan.",
        confirmButtonColor: "#2563eb",
      });

      closeModal();

      await refreshData();
    } catch (err) {
      console.error("Create Menu Error :", err);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Menu gagal ditambahkan.",
        confirmButtonColor: "#2563eb",
      });
    }
  };

  /* ========================================
     UPDATE MENU
  ======================================== */

  const updateMenu = async () => {
    if (!validateForm()) return;

    if (!selectedId) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "ID menu tidak ditemukan.",
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    try {
      await axios.put(`${API_MENU}/${selectedId}`, {
        ...formData,
        category_id: Number(formData.category_id),
        harga: Number(formData.harga),
        stok: Number(formData.stok),
      });

      await Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Menu berhasil diperbarui.",
        confirmButtonColor: "#2563eb",
      });

      closeModal();

      await refreshData();
    } catch (err) {
      console.error("Update Menu Error :", err);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Menu gagal diperbarui.",
        confirmButtonColor: "#2563eb",
      });
    }
  };

  /* ========================================
     DELETE MENU
  ======================================== */

  const deleteMenu = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Menu?",
      text: "Data menu yang dihapus tidak dapat dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_MENU}/${id}`);

      await Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Menu berhasil dihapus.",
        confirmButtonColor: "#2563eb",
      });

      await refreshData();

      setCurrentPage((prevPage) => {
        const nextPage = Math.max(1, prevPage);
        return nextPage;
      });
    } catch (err) {
      console.error("Delete Menu Error :", err);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Menu gagal dihapus.",
        confirmButtonColor: "#2563eb",
      });
    }
  };

    /* ========================================
     RENDER
  ======================================== */

  return (
    <MainLayout title="Menus">
      <div className="menus-container">

        {/* ========================================
            HERO
        ======================================== */}

        <section className="menus-hero">

          <div className="menus-hero-left">

            <div className="menus-hero-icon">
              <Utensils size={34} />
            </div>

            <div>

              <h1 className="menus-title">
                Menu Management
              </h1>

              <p className="menus-subtitle">
                Kelola seluruh daftar menu restoran,
                kategori, harga, stok, gambar,
                dan informasi menu secara lengkap.
              </p>

            </div>

          </div>

          <button
            type="button"
            className="menus-add-button"
            onClick={openCreateModal}
          >
            <Plus size={20} />

            <span>
              Tambah Menu
            </span>
          </button>

        </section>

        {/* ========================================
            TOOLBAR
        ======================================== */}

        <section className="menus-toolbar">

          <div className="menus-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Cari nama menu, kategori, atau deskripsi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <button
            type="button"
            className="menus-refresh"
            onClick={refreshData}
          >
            <RefreshCw size={18} />

            <span>
              Refresh
            </span>

          </button>

        </section>

        {/* ========================================
            INFO
        ======================================== */}

        <section className="menus-info">

          <div>

            Total Menu :

            <strong>
              {" "}
              {filteredMenus.length}
            </strong>

          </div>

          <div>

            Halaman

            <strong>
              {" "}
              {currentPage}
            </strong>

            {" / "}

            <strong>
              {totalPages}
            </strong>

          </div>

        </section>

        {/* ========================================
            TABLE
        ======================================== */}

        <section className="menus-table-card">

          <table className="menus-table">

            <thead>

              <tr>

                <th width="70">
                  No
                </th>

                <th>
                  Menu
                </th>

                <th width="180">
                  Kategori
                </th>

                <th width="160">
                  Harga
                </th>

                <th width="120">
                  Stok
                </th>

                <th width="180">
                  Aksi
                </th>

              </tr>

            </thead>

            <tbody>

                              {/* ========================================
                  LOADING
              ======================================== */}

              {loading && (
                <tr>
                  <td
                    colSpan={6}
                    className="table-loading"
                  >
                    Mengambil data menu...
                  </td>
                </tr>
              )}

              {/* ========================================
                  ERROR
              ======================================== */}

              {!loading && error && (
                <tr>
                  <td
                    colSpan={6}
                    className="table-error"
                  >
                    {error}
                  </td>
                </tr>
              )}

              {/* ========================================
                  EMPTY DATA
              ======================================== */}

              {!loading &&
                !error &&
                currentMenus.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="table-empty"
                    >
                      Belum ada data menu.
                    </td>
                  </tr>
                )}

              {/* ========================================
                  TABLE DATA
              ======================================== */}

              {!loading &&
                !error &&
                currentMenus.map((menu, index) => (
                  <tr key={menu.id}>

                    {/* NO */}

                    <td>
                      {startIndex + index + 1}
                    </td>

                    {/* MENU */}

                    <td>

                      <div className="menu-name">

                        {menu.gambar ? (
                          <img
                            src={menu.gambar}
                            alt={menu.nama_menu}
                            className="menu-image"
                          />
                        ) : (
                          <div className="menu-image-placeholder">
                            <ImageIcon size={26} />
                          </div>
                        )}

                        <div className="menu-detail">

                          <strong>
                            {menu.nama_menu}
                          </strong>

                          <p>
                            {menu.deskripsi || "-"}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}

                    <td>

                      <span className="menu-badge">
                        {menu.nama_kategori ??
                          "Tanpa Kategori"}
                      </span>

                    </td>

                    {/* PRICE */}

                    <td>
                      {formatRupiah(menu.harga)}
                    </td>

                    {/* STOCK */}

                    <td>

                      <span
                        className={
                          Number(menu.stok) <= 5
                            ? "stock-warning"
                            : "stock-normal"
                        }
                      >
                        {menu.stok}
                      </span>

                    </td>

                    {/* ACTION */}

                    <td>

                      <div className="table-actions">

                        <button
                          type="button"
                          className="btn-edit"
                          onClick={() =>
                            openEditModal(menu)
                          }
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="btn-delete"
                          onClick={() =>
                            deleteMenu(menu.id)
                          }
                        >
                          Hapus
                        </button>

                      </div>

                    </td>

                  </tr>
                ))}

            </tbody>

          </table>

        </section>

                {/* ========================================
            PAGINATION
        ======================================== */}

        <section className="pagination">

          <button
            className="pagination-button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => prev - 1)
            }
          >
            Sebelumnya
          </button>

          <div className="pagination-number">

            {Array.from(
              { length: totalPages },
              (_, index) => (

                <button
                  key={index}
                  className={
                    currentPage === index + 1
                      ? "page-active"
                      : ""
                  }
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                >
                  {index + 1}
                </button>

              )
            )}

          </div>

          <button
            className="pagination-button"
            disabled={
              currentPage === totalPages
            }
            onClick={() =>
              setCurrentPage((prev) => prev + 1)
            }
          >
            Selanjutnya
          </button>

        </section>



        {/* ========================================
            MODAL TAMBAH / EDIT MENU
        ======================================== */}

        {showModal && (

          <div className="modal-overlay">

            <div className="modal-container">

              {/* ==========================
                  MODAL HEADER
              ========================== */}

              <div className="modal-header">

                <h2>
                  {isEdit
                    ? "Edit Menu"
                    : "Tambah Menu"}
                </h2>

                <button
                  className="modal-close"
                  onClick={closeModal}
                >
                  ×
                </button>

              </div>



              {/* ==========================
                  MODAL BODY
              ========================== */}

              <div className="modal-body">

                {/* Nama Menu */}

                <div className="form-group">

                  <label>
                    Nama Menu
                  </label>

                  <input
                    type="text"
                    name="nama_menu"
                    placeholder="Masukkan nama menu"
                    value={formData.nama_menu}
                    onChange={handleChange}
                  />

                </div>



                {/* Kategori */}

                <div className="form-group">

                  <label>
                    Kategori
                  </label>

                  <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                  >

                    <option value="">
                      Pilih kategori
                    </option>

                    {categories.map((category) => (

                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.nama_kategori}
                      </option>

                    ))}

                  </select>

                </div>

                                {/* Harga */}

                <div className="form-group">

                  <label>
                    Harga
                  </label>

                  <input
                    type="number"
                    name="harga"
                    placeholder="Contoh: 15000"
                    value={formData.harga}
                    onChange={handleChange}
                  />

                </div>



                {/* Stok */}

                <div className="form-group">

                  <label>
                    Stok
                  </label>

                  <input
                    type="number"
                    name="stok"
                    placeholder="Jumlah stok"
                    value={formData.stok}
                    onChange={handleChange}
                  />

                </div>



                {/* Gambar */}

                <div className="form-group">

                  <label>
                    Gambar Menu
                  </label>

                  <input
                    type="text"
                    name="gambar"
                    placeholder="URL gambar menu"
                    value={formData.gambar}
                    onChange={handleChange}
                  />

                  <small className="input-helper">
                    Masukkan URL gambar menu
                  </small>

                </div>



                {/* Deskripsi */}

                <div className="form-group">

                  <label>
                    Deskripsi
                  </label>

                  <textarea
                    name="deskripsi"
                    placeholder="Masukkan deskripsi menu"
                    value={formData.deskripsi}
                    onChange={handleChange}
                  />

                </div>

              </div>



              {/* ========================================
                  MODAL FOOTER
              ======================================== */}

              <div className="modal-footer">

                <button
                  className="btn-cancel"
                  onClick={closeModal}
                >
                  Batal
                </button>

                <button
                  className="btn-save"
                  onClick={() => {

                    if (isEdit) {
                      updateMenu();
                    } else {
                      createMenu();
                    }

                  }}
                >
                  {isEdit
                    ? "Update"
                    : "Simpan"}
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </MainLayout>

  );

}