"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import MainLayout from "@/components/layout/MainLayout";

import {
  Plus,
  Search,
  Tags,
  RefreshCw,
} from "lucide-react";

import "./categories.css";

export default function CategoriesPage() {
  /* ========================================
     API
  ======================================== */

  const API_URL =
    "http://localhost:5000/api/categories";

  /* ========================================
     State Data
  ======================================== */

  const [categories, setCategories] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  /* ========================================
     Search
  ======================================== */

  const [search, setSearch] =
    useState("");

  /* ========================================
     Modal
  ======================================== */

  const [showModal, setShowModal] =
    useState(false);

  const [isEdit, setIsEdit] =
    useState(false);

  const [selectedId, setSelectedId] =
    useState(null);

  /* ========================================
     Form
  ======================================== */

  const [formData, setFormData] =
    useState({
      nama_kategori: "",
    });

  /* ========================================
     Pagination
  ======================================== */

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 8;

  /* ========================================
     Fetch Categories
  ======================================== */

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response =
        await axios.get(API_URL);

      setCategories(response.data);

      setError("");
    } catch (err) {
      console.error(err);

      setError(
        "Gagal mengambil data kategori."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ========================================
     Load Data
  ======================================== */

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ========================================
     Search
  ======================================== */

  const filteredCategories =
    useMemo(() => {
      return categories.filter((item) =>
        item.nama_kategori
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }, [categories, search]);

  /* ========================================
     Pagination
  ======================================== */

  const totalPages = Math.ceil(
    filteredCategories.length /
      itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const currentCategories =
    filteredCategories.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  /* ========================================
     Modal
  ======================================== */

  const openCreateModal = () => {
    setIsEdit(false);

    setSelectedId(null);

    setFormData({
      nama_kategori: "",
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);

    setIsEdit(false);

    setSelectedId(null);

    setFormData({
      nama_kategori: "",
    });
  };

  /* ========================================
     Handle Input
  ======================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ========================================
     Validation
  ======================================== */

  const validateForm = () => {
    if (
      formData.nama_kategori.trim() === ""
    ) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Nama kategori wajib diisi.",
        confirmButtonColor: "#2563eb",
      });

      return false;
    }

    if (
      formData.nama_kategori.trim().length < 3
    ) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "Nama kategori minimal 3 karakter.",
        confirmButtonColor: "#2563eb",
      });

      return false;
    }

    return true;
  };

/* ========================================
   Create Category
======================================== */

const createCategory = async () => {

  if (!validateForm()) return;


  try {

    await axios.post(
      API_URL,
      formData
    );


    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Kategori berhasil ditambahkan.",
      confirmButtonColor: "#2563eb",
    });


    closeModal();

    fetchCategories();


  } catch (err) {

    console.error(err);


    Swal.fire({
      icon: "error",
      title: "Gagal",
      text: "Kategori gagal ditambahkan.",
      confirmButtonColor: "#2563eb",
    });

  }

};



/* ========================================
   Update Category
======================================== */

const updateCategory = async () => {


  if (!validateForm()) return;


  try {


    await axios.put(
      `${API_URL}/${selectedId}`,
      formData
    );


    Swal.fire({

      icon: "success",

      title: "Berhasil",

      text: "Kategori berhasil diperbarui.",

      confirmButtonColor: "#2563eb",

    });


    closeModal();


    fetchCategories();


  } catch(err) {


    console.error(err);


    Swal.fire({

      icon:"error",

      title:"Gagal",

      text:"Kategori gagal diperbarui.",

      confirmButtonColor:"#2563eb",

    });


  }


};




/* ========================================
   Delete Category
======================================== */

const deleteCategory = async (id) => {


  const result = await Swal.fire({

    title:"Apakah yakin?",

    text:"Kategori akan dihapus.",

    icon:"warning",

    showCancelButton:true,

    confirmButtonText:"Ya, hapus",

    cancelButtonText:"Batal",

    confirmButtonColor:"#ef4444",

    cancelButtonColor:"#64748b",

  });



  if(!result.isConfirmed) return;



  try {


    await axios.delete(
      `${API_URL}/${id}`
    );



    Swal.fire({

      icon:"success",

      title:"Terhapus",

      text:"Kategori berhasil dihapus.",

      confirmButtonColor:"#2563eb",

    });



    fetchCategories();



  } catch(err){


    console.error(err);



    Swal.fire({

      icon:"error",

      title:"Gagal",

      text:"Kategori gagal dihapus.",

      confirmButtonColor:"#2563eb",

    });


  }


};

  /* ========================================
     RETURN
  ======================================== */

  return (
    <MainLayout title="Categories">
      <div className="categories-container">

        {/* ===========================
            HERO
        ============================ */}

        <section className="categories-hero">

          <div className="categories-hero-left">

            <div className="categories-hero-icon">
              <Tags size={36} />
            </div>

            <div>

              <h1 className="categories-title">
                Categories Management
              </h1>

              <p className="categories-subtitle">
                Kelola kategori menu restoran
                dengan mudah melalui halaman
                ini.
              </p>

            </div>

          </div>

          <button
            className="categories-add-button"
            onClick={openCreateModal}
          >

            <Plus size={20} />

            <span>
              Tambah Kategori
            </span>

          </button>

        </section>

        {/* ===========================
            TOOLBAR
        ============================ */}

        <section className="categories-toolbar">

          <div className="categories-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Cari kategori..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <button
            className="categories-refresh"
            onClick={fetchCategories}
          >

            <RefreshCw size={18} />

            <span>
              Refresh
            </span>

          </button>

        </section>

        {/* ===========================
            INFO
        ============================ */}

        <section className="categories-info">

          <span>

            Total Data :

            <strong>
              {" "}
              {filteredCategories.length}
            </strong>

          </span>

          <span>

            Halaman

            <strong>
              {" "}
              {currentPage}
            </strong>

            {" / "}

            <strong>
              {totalPages || 1}
            </strong>

          </span>

        </section>

        {/* ========================================
            TABLE
        ======================================== */}

        <section className="categories-table-card">

          <table className="categories-table">

            <thead>

              <tr>

                <th style={{ width: "8%" }}>
                  No
                </th>

                <th>
                  Nama Kategori
                </th>

                <th style={{ width: "25%" }}>
                  Tanggal Dibuat
                </th>

                <th style={{ width: "20%" }}>
                  Aksi
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ===============================
                  Loading
              =============================== */}

              {loading && (

                <tr>

                  <td
                    colSpan={4}
                    className="table-loading"
                  >

                    Sedang mengambil data
                    kategori...

                  </td>

                </tr>

              )}

              {/* ===============================
                  Error
              =============================== */}

              {!loading &&
                error && (

                <tr>

                  <td
                    colSpan={4}
                    className="table-error"
                  >

                    {error}

                  </td>

                </tr>

              )}

              {/* ===============================
                  Empty
              =============================== */}

              {!loading &&
                !error &&
                currentCategories.length === 0 && (

                <tr>

                  <td
                    colSpan={4}
                    className="table-empty"
                  >

                    Belum ada kategori.

                  </td>

                </tr>

              )}

              {/* ===============================
                  Data
              =============================== */}

              {!loading &&
                !error &&
                currentCategories.map(
                  (
                    item,
                    index
                  ) => (

                  <tr key={item.id}>

                    <td>

                      {startIndex +
                        index +
                        1}

                    </td>

                    <td>

                      <div className="category-name">

                        <Tags
                          size={18}
                        />

                        <span>

                          {
                            item.nama_kategori
                          }

                        </span>

                      </div>

                    </td>

                    <td>

                      {item.created_at
                        ? new Date(
                            item.created_at
                          ).toLocaleDateString(
                            "id-ID",
                            {
                              day: "2-digit",
                              month:
                                "long",
                              year:
                                "numeric",
                            }
                          )
                        : "-"}

                    </td>

                    <td>

                      <div className="table-actions">

                        <button
                          className="btn-edit"
                          onClick={() => {

                            setSelectedId(
                              item.id
                            );

                            setFormData({
                              nama_kategori:
                                item.nama_kategori,
                            });

                            setIsEdit(
                              true
                            );

                            setShowModal(
                              true
                            );

                          }}
                        >

                          Edit

                        </button>

                        <button
                          className="btn-delete"
                          onClick={() =>
                            deleteCategory(
                              item.id
                            )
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
            disabled={
              currentPage === 1
            }
            onClick={() =>
              setCurrentPage(
                (prev) =>
                  prev - 1
              )
            }
          >

            Sebelumnya

          </button>

          <div className="pagination-number">

            {Array.from(
              {
                length:
                  totalPages ||
                  1,
              },
              (
                _,
                index
              ) => (

                <button
                  key={index}
                  className={
                    currentPage ===
                    index + 1
                      ? "page-active"
                      : ""
                  }
                  onClick={() =>
                    setCurrentPage(
                      index +
                        1
                    )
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
              currentPage ===
                totalPages ||
              totalPages ===
                0
            }
            onClick={() =>
              setCurrentPage(
                (prev) =>
                  prev + 1
              )
            }
          >

            Selanjutnya

          </button>

        </section>

        {/* ===================================================
            Modal Tambah / Edit
        =================================================== */}

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-container">
              {/* Header Modal */}

              <div className="modal-header">
                <h2>
                  {isEdit
                    ? "Edit Kategori"
                    : "Tambah Kategori"}
                </h2>

                <button
                  className="modal-close"
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>

              {/* Body Modal */}

              <div className="modal-body">
                <div className="form-group">
                  <label>Nama Kategori</label>

                  <input
                    type="text"
                    name="nama_kategori"
                    placeholder="Masukkan nama kategori"
                    value={formData.nama_kategori}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Footer Modal */}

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
                      updateCategory();
                    } else {
                      createCategory();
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