"use client";

/* ========================================
   IMPORT
======================================== */

import { useEffect, useMemo, useState } from "react";

import axios from "axios";

import Swal from "sweetalert2";

import MainLayout from "@/components/layout/MainLayout";

import {
  ShoppingCart,
  Search,
  RefreshCw,
  Receipt,
  Plus,
  Minus,
  Trash2,
  Wallet,
} from "lucide-react";

import "./transactions.css";

/* ========================================
   PAGE
======================================== */

export default function TransactionsPage() {
  /* ========================================
     API
  ======================================== */

  const MENU_API =
    "http://localhost:5000/api/menus";

  const TRANSACTION_API =
    "http://localhost:5000/api/transactions";

  /* ========================================
     DATA MENU
  ======================================== */

  const [menus, setMenus] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  /* ========================================
     SEARCH MENU
  ======================================== */

  const [search, setSearch] =
    useState("");

  /* ========================================
     CART
  ======================================== */

  const [cart, setCart] =
    useState([]);

  /* ========================================
     PAYMENT
  ======================================== */

  const [bayar, setBayar] =
    useState("");

  /* ========================================
     CHECKOUT RESULT
  ======================================== */

  const [lastTransaction, setLastTransaction] =
    useState(null);

  /* ========================================
     MODAL RECEIPT
  ======================================== */

  const [showReceipt, setShowReceipt] =
    useState(false);

  /* ========================================
     FETCH MENUS
  ======================================== */

  const fetchMenus = async () => {
    try {
      setLoading(true);

      const response =
        await axios.get(MENU_API);

      setMenus(response.data);

      setError("");
    } catch (err) {
      console.error(err);

      setError(
        "Gagal mengambil data menu."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ========================================
     LOAD DATA
  ======================================== */

  useEffect(() => {
    fetchMenus();
  }, []);

  /* ========================================
     FILTER MENU
  ======================================== */

  const filteredMenus =
    useMemo(() => {
      return menus.filter((item) => {
        return (
          item.nama_menu
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          item.nama_kategori
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
        );
      });
    }, [menus, search]);

  /* ========================================
     ADD TO CART
  ======================================== */

  const addToCart = (menu) => {
    if (menu.stok <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Stok Habis",
        text:
          "Menu tidak dapat ditambahkan.",
        confirmButtonColor:
          "#2563eb",
      });

      return;
    }

    const existingItem =
      cart.find(
        (item) =>
          item.id === menu.id
      );

    if (existingItem) {
      if (
        existingItem.qty >= menu.stok
      ) {
        Swal.fire({
          icon: "warning",
          title:
            "Stok Tidak Mencukupi",
          text:
            "Jumlah pesanan melebihi stok.",
          confirmButtonColor:
            "#2563eb",
        });

        return;
      }

      setCart((prev) =>
        prev.map((item) =>
          item.id === menu.id
            ? {
                ...item,
                qty:
                  item.qty + 1,
              }
            : item
        )
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          id: menu.id,
          nama_menu:
            menu.nama_menu,
          harga: Number(
            menu.harga
          ),
          stok: Number(
            menu.stok
          ),
          qty: 1,
        },
      ]);
    }
  };

  /* ========================================
     INCREASE QTY
  ======================================== */

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) => {
        if (
          item.id === id &&
          item.qty < item.stok
        ) {
          return {
            ...item,
            qty:
              item.qty + 1,
          };
        }

        return item;
      })
    );
  };

  /* ========================================
     DECREASE QTY
  ======================================== */

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.id === id
          ) {
            return {
              ...item,
              qty:
                item.qty - 1,
            };
          }

          return item;
        })
        .filter(
          (item) =>
            item.qty > 0
        )
    );
  };

  /* ========================================
     REMOVE ITEM
  ======================================== */

  const removeItem = (id) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );
  };

    /* ========================================
     SUBTOTAL
  ======================================== */

  const getSubtotal = (item) => {
    return (
      Number(item.harga) *
      Number(item.qty)
    );
  };

  /* ========================================
     TOTAL
  ======================================== */

  const total =
    useMemo(() => {
      return cart.reduce(
        (sum, item) =>
          sum + getSubtotal(item),
        0
      );
    }, [cart]);

  /* ========================================
     KEMBALIAN
  ======================================== */

  const kembalian =
    bayar === ""
      ? 0
      : Number(bayar) - total;

  /* ========================================
     FORMAT RUPIAH
  ======================================== */

  const formatRupiah = (value) => {
    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
      }
    ).format(Number(value));
  };

  /* ========================================
     RESET TRANSACTION
  ======================================== */

  const resetTransaction = () => {
    setCart([]);

    setBayar("");

    setLastTransaction(null);

    setShowReceipt(false);
  };

  /* ========================================
     VALIDATION
  ======================================== */

  const validateCheckout = () => {

    if (cart.length === 0) {

      Swal.fire({

        icon: "warning",

        title: "Keranjang Kosong",

        text: "Silakan pilih menu terlebih dahulu.",

        confirmButtonColor: "#2563eb",

      });

      return false;

    }

    if (bayar === "") {

      Swal.fire({

        icon: "warning",

        title: "Pembayaran",

        text: "Nominal pembayaran wajib diisi.",

        confirmButtonColor: "#2563eb",

      });

      return false;

    }

    if (Number(bayar) < total) {

      Swal.fire({

        icon: "warning",

        title: "Pembayaran Kurang",

        text:
          "Nominal pembayaran masih kurang.",

        confirmButtonColor: "#2563eb",

      });

      return false;

    }

    return true;

  };

  /* ========================================
     CHECKOUT
  ======================================== */

  const checkout = async () => {

    if (!validateCheckout()) return;

    try {

      const payload = {

        bayar: Number(bayar),

        items: cart.map((item) => ({

          menu_id: item.id,

          qty: item.qty,

        })),

      };

      const response =
        await axios.post(
          TRANSACTION_API,
          payload
        );

      setLastTransaction({

        id: response.data.transaction_id,

        tanggal: new Date(),

        total,

        bayar: Number(bayar),

        kembalian,

        items: cart,

      });

      setShowReceipt(true);

      Swal.fire({

        icon: "success",

        title: "Berhasil",

        text: "Transaksi berhasil disimpan.",

        timer: 1800,

        showConfirmButton: false,

      });

      fetchMenus();

    } catch (err) {

      console.error(err);

      Swal.fire({

        icon: "error",

        title: "Gagal",

        text:
          err.response?.data?.message ||
          "Transaksi gagal.",

        confirmButtonColor: "#2563eb",

      });

    }

  };

  /* ========================================
     CLOSE RECEIPT
  ======================================== */

  const closeReceipt = () => {

    resetTransaction();

    fetchMenus();

  };

  /* ========================================
     RETURN
  ======================================== */

  return (

    <MainLayout title="Transactions">

      <div className="transactions-container">

        {/* ===============================
            HERO
        =============================== */}

        <section className="transactions-hero">

          <div className="transactions-hero-left">

            <div className="transactions-hero-icon">

              <ShoppingCart size={36} />

            </div>

            <div>

              <h1 className="transactions-title">

                Transactions

              </h1>

              <p className="transactions-subtitle">

                Pilih menu, kelola keranjang,
                lakukan pembayaran, dan
                selesaikan transaksi kasir.

              </p>

            </div>

          </div>

        </section>

        {/* ===============================
            TOOLBAR
        =============================== */}

        <section className="transactions-toolbar">

          <div className="transactions-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Cari menu..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <button
            className="transactions-refresh"
            onClick={fetchMenus}
          >

            <RefreshCw size={18} />

            <span>

              Refresh

            </span>

          </button>

        </section>

        {/* ===============================
            INFO
        =============================== */}

        <section className="transactions-info">

          <span>

            Total Menu :

            <strong>

              {" "}

              {filteredMenus.length}

            </strong>

          </span>

          <span>

            Item Keranjang :

            <strong>

              {" "}

              {cart.length}

            </strong>

          </span>

        </section>

        {/* ===============================
            CONTENT
        =============================== */}

        <div className="transactions-content">
                      {/* ========================================
              LEFT PANEL
              DAFTAR MENU
          ======================================== */}

          <section className="transactions-menu-panel">

            <div className="panel-header">

              <h2>

                Daftar Menu

              </h2>

              <span>

                {filteredMenus.length} Menu

              </span>

            </div>

            <div className="transactions-menu-list">

              {/* ===============================
                  LOADING
              =============================== */}

              {loading && (

                <div className="transactions-empty">

                  Sedang mengambil data menu...

                </div>

              )}

              {/* ===============================
                  ERROR
              =============================== */}

              {!loading && error && (

                <div className="transactions-error">

                  {error}

                </div>

              )}

              {/* ===============================
                  EMPTY
              =============================== */}

              {!loading &&
                !error &&
                filteredMenus.length === 0 && (

                  <div className="transactions-empty">

                    Menu tidak ditemukan.

                  </div>

              )}

              {/* ===============================
                  MENU CARD
              =============================== */}

              {!loading &&
                !error &&
                filteredMenus.map((menu) => (

                  <div
                    key={menu.id}
                    className="transaction-menu-card"
                  >

                    {/* ======================
                        GAMBAR MENU
                    ====================== */}

                    <div className="transaction-menu-image">

                      {menu.gambar ? (

                        <img
                          src={menu.gambar}
                          alt={menu.nama_menu}
                        />

                      ) : (

                        <div className="transaction-no-image">

                          <Receipt size={36} />

                        </div>

                      )}

                    </div>

                    {/* ======================
                        BODY
                    ====================== */}

                    <div className="transaction-menu-body">

                      <span className="transaction-category">

                        {menu.nama_kategori}

                      </span>

                      <h3>

                        {menu.nama_menu}

                      </h3>

                      <p>

                        {menu.deskripsi ||
                          "Tidak ada deskripsi."}

                      </p>

                    </div>

                    {/* ======================
                        FOOTER
                    ====================== */}

                    <div className="transaction-menu-footer">

                      <div>

                        <div className="transaction-price">

                          {formatRupiah(
                            menu.harga
                          )}

                        </div>

                        <div className="transaction-stock">

                          Stok : {menu.stok}

                        </div>

                      </div>

                      <button
                        className="transaction-add-button"
                        disabled={
                          Number(menu.stok) <= 0
                        }
                        onClick={() =>
                          addToCart(menu)
                        }
                      >

                        <Plus size={18} />

                      </button>

                    </div>

                  </div>

                ))}

            </div>

          </section>

          {/* ========================================
              RIGHT PANEL
              KERANJANG
          ======================================== */}

          <aside className="transactions-cart-panel">

            <div className="panel-header">

              <h2>

                Keranjang

              </h2>

              <span>

                {cart.length} Item

              </span>

            </div>

            {/* ===============================
                KERANJANG KOSONG
            =============================== */}

            {cart.length === 0 && (

              <div className="cart-empty">

                <ShoppingCart
                  size={48}
                />

                <p>

                  Belum ada menu yang dipilih.

                </p>

              </div>

            )}

            {/* ===============================
                ITEM KERANJANG
            =============================== */}

            {cart.length > 0 && (

              <div className="cart-list">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="cart-item"
                  >

                    <div className="cart-item-info">

                      <h4>

                        {item.nama_menu}

                      </h4>

                      <span>

                        {formatRupiah(
                          item.harga
                        )}

                      </span>

                    </div>

                    <div className="cart-item-action">

                      <button
                        className="qty-button"
                        onClick={() =>
                          decreaseQty(
                            item.id
                          )
                        }
                      >

                        <Minus size={16} />

                      </button>

                      <span className="qty-text">

                        {item.qty}

                      </span>

                      <button
                        className="qty-button"
                        onClick={() =>
                          increaseQty(
                            item.id
                          )
                        }
                      >

                        <Plus size={16} />

                      </button>

                      <button
                        className="delete-cart-button"
                        onClick={() =>
                          removeItem(
                            item.id
                          )
                        }
                      >

                        <Trash2
                          size={17}
                        />

                      </button>

                    </div>

                    <div className="cart-subtotal">

                      {formatRupiah(
                        getSubtotal(item)
                      )}

                    </div>

                  </div>

                ))}

              </div>

            )}

                                {/* ========================================
                        SUMMARY
                    ======================================== */}

                    <div className="cart-summary">

                      <div className="summary-row">

                        <span>

                          Total Item

                        </span>

                        <strong>

                          {cart.reduce(
                            (sum, item) =>
                              sum + item.qty,
                            0
                          )}

                        </strong>

                      </div>

                      <div className="summary-row">

                        <span>

                          Total Harga

                        </span>

                        <strong>

                          {formatRupiah(total)}

                        </strong>

                      </div>

                    </div>

                    {/* ========================================
                        PAYMENT
                    ======================================== */}

                    <div className="payment-section">

                      <div className="payment-title">

                        <Wallet size={20} />

                        <span>

                          Pembayaran

                        </span>

                      </div>

                      <div className="payment-group">

                        <label>

                          Total

                        </label>

                        <input
                          type="text"
                          value={formatRupiah(total)}
                          readOnly
                          className="payment-readonly"
                        />

                      </div>

                      <div className="payment-group">

                        <label>

                          Nominal Bayar

                        </label>

                        <input
                          type="number"
                          min="0"
                          placeholder="Masukkan nominal pembayaran"
                          value={bayar}
                          onChange={(e) =>
                            setBayar(
                              e.target.value
                            )
                          }
                        />

                      </div>

                      <div className="payment-group">

                        <label>

                          Kembalian

                        </label>

                        <input
                          type="text"
                          readOnly
                          className="payment-readonly"
                          value={
                            bayar === ""
                              ? "-"
                              : formatRupiah(
                                  kembalian
                                )
                          }
                        />

                      </div>

                    </div>

                    {/* ========================================
                        CHECKOUT
                    ======================================== */}

                    <button
                      className="checkout-button"
                      disabled={
                        cart.length === 0
                      }
                      onClick={checkout}
                    >

                      <ShoppingCart
                        size={20}
                      />

                      <span>

                        Checkout

                      </span>

                    </button>

                  </aside>

                </div>

                        {/* ========================================
            RECEIPT MODAL
        ======================================== */}

        {showReceipt && lastTransaction && (

          <div className="receipt-overlay">

            <div className="receipt-modal">

              {/* ===============================
                  HEADER
              =============================== */}

              <div className="receipt-header">

                <Receipt size={34} />

                <h2>

                  Struk Pembayaran

                </h2>

                <p>

                  Restoran Kasir App

                </p>

              </div>

              {/* ===============================
                  INFO
              =============================== */}

              <div className="receipt-info">

                <div>

                  <span>

                    No Transaksi

                  </span>

                  <strong>

                    #{lastTransaction.id}

                  </strong>

                </div>

                <div>

                  <span>

                    Tanggal

                  </span>

                  <strong>

                    {new Date(
                      lastTransaction.tanggal
                    ).toLocaleString("id-ID")}

                  </strong>

                </div>

              </div>

              {/* ===============================
                  TABLE
              =============================== */}

              <table className="receipt-table">

                <thead>

                  <tr>

                    <th>

                      Menu

                    </th>

                    <th>

                      Qty

                    </th>

                    <th>

                      Harga

                    </th>

                    <th>

                      Subtotal

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {lastTransaction.items.map(
                    (item) => (

                      <tr key={item.id}>

                        <td>

                          {item.nama_menu}

                        </td>

                        <td>

                          {item.qty}

                        </td>

                        <td>

                          {formatRupiah(
                            item.harga
                          )}

                        </td>

                        <td>

                          {formatRupiah(
                            getSubtotal(item)
                          )}

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

              {/* ===============================
                  TOTAL
              =============================== */}

              <div className="receipt-summary">

                <div className="receipt-row">

                  <span>

                    Total

                  </span>

                  <strong>

                    {formatRupiah(
                      lastTransaction.total
                    )}

                  </strong>

                </div>

                <div className="receipt-row">

                  <span>

                    Bayar

                  </span>

                  <strong>

                    {formatRupiah(
                      lastTransaction.bayar
                    )}

                  </strong>

                </div>

                <div className="receipt-row">

                  <span>

                    Kembalian

                  </span>

                  <strong className="receipt-change">

                    {formatRupiah(
                      lastTransaction.kembalian
                    )}

                  </strong>

                </div>

              </div>

              {/* ===============================
                  FOOTER
              =============================== */}

              <div className="receipt-footer">

                <p>

                  Terima kasih telah berbelanja.

                </p>

                <button
                  className="receipt-close-button"
                  onClick={closeReceipt}
                >

                  Selesai

                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </MainLayout>

  );

}