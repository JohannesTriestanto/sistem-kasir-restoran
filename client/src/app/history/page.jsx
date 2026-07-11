"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import MainLayout from "@/components/layout/MainLayout";

import {
  History,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  Receipt,
} from "lucide-react";

import "./history.css";


export default function HistoryPage() {


  /* ========================================
     API ENDPOINT
  ======================================== */

  const API_TRANSACTION =
    "http://localhost:5000/api/transactions";



  /* ========================================
     TRANSACTION STATE
  ======================================== */

  const [transactions, setTransactions] =
    useState([]);


  const [loading, setLoading] =
    useState(true);


  const [error, setError] =
    useState("");



  /* ========================================
     SEARCH STATE
  ======================================== */

  const [search, setSearch] =
    useState("");



  /* ========================================
     DETAIL MODAL STATE
  ======================================== */

  const [showDetail, setShowDetail] =
    useState(false);


  const [detailData, setDetailData] =
    useState(null);



  /* ========================================
     PAGINATION STATE
  ======================================== */

  const [currentPage, setCurrentPage] =
    useState(1);


  const itemsPerPage = 8;



  /* ========================================
     FETCH ALL TRANSACTIONS
  ======================================== */

  const fetchTransactions = async () => {

    try {

      setLoading(true);


      const response =
        await axios.get(
          API_TRANSACTION
        );


      setTransactions(
        Array.isArray(response.data)
          ? response.data
          : []
      );


      setError("");


    } catch (err) {


      console.error(
        "Fetch Transaction Error :",
        err
      );


      setTransactions([]);


      setError(
        "Gagal mengambil data transaksi."
      );


    } finally {


      setLoading(false);


    }

  };



  /* ========================================
     INITIAL LOAD
  ======================================== */

  useEffect(() => {

    fetchTransactions();

  }, []);




  /* ========================================
     REFRESH DATA
  ======================================== */

  const refreshData = async () => {

    await fetchTransactions();

  };



  /* ========================================
     SEARCH FILTER
  ======================================== */

  const filteredTransactions =
    useMemo(() => {


      const keyword =
        search
          .trim()
          .toLowerCase();



      if (!keyword) {

        return transactions;

      }



      return transactions.filter(
        (transaction) => {


          const id =
            String(
              transaction.id ?? ""
            )
            .toLowerCase();



          const total =
            String(
              transaction.total ?? ""
            )
            .toLowerCase();



          const bayar =
            String(
              transaction.bayar ?? ""
            )
            .toLowerCase();



          const tanggal =
            String(
              transaction.tanggal ?? ""
            )
            .toLowerCase();



          return (

            id.includes(keyword)

            ||

            total.includes(keyword)

            ||

            bayar.includes(keyword)

            ||

            tanggal.includes(keyword)

          );


        }

      );


    }, [
      transactions,
      search,
    ]);




  /* ========================================
     RESET PAGE WHEN SEARCH CHANGE
  ======================================== */

  useEffect(() => {

    setCurrentPage(1);

  }, [search]);




  /* ========================================
     TOTAL PAGE
  ======================================== */

  const totalPages =
    useMemo(() => {


      return Math.max(
        1,
        Math.ceil(
          filteredTransactions.length /
          itemsPerPage
        )
      );


    }, [
      filteredTransactions
    ]);




  /* ========================================
     START INDEX
  ======================================== */

  const startIndex =
    useMemo(() => {


      return (
        (currentPage - 1)
        *
        itemsPerPage
      );


    }, [
      currentPage
    ]);




  /* ========================================
     CURRENT TRANSACTIONS
  ======================================== */

  const currentTransactions =
    useMemo(() => {


      return filteredTransactions.slice(
        startIndex,
        startIndex + itemsPerPage
      );


    }, [
      filteredTransactions,
      startIndex
    ]);




  /* ========================================
     FORMAT RUPIAH
  ======================================== */

  const formatRupiah = (value) => {


    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }

    ).format(
      Number(value || 0)
    );


  };


    /* ========================================
     OPEN DETAIL TRANSACTION
  ======================================== */

  const openDetail = async (id) => {

    try {

      const response =
        await axios.get(
          `${API_TRANSACTION}/${id}`
        );


      setDetailData(
        response.data
      );


      setShowDetail(true);


    } catch (err) {


      console.error(
        "Detail Transaction Error :",
        err
      );


      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Detail transaksi gagal dimuat.",
        confirmButtonColor: "#2563eb",
      });


    }

  };



  /* ========================================
     CLOSE DETAIL MODAL
  ======================================== */

  const closeDetail = () => {

    setShowDetail(false);

    setDetailData(null);

  };



  /* ========================================
     DELETE TRANSACTION
  ======================================== */

  const deleteTransaction = async (id) => {


    const result =
      await Swal.fire({

        title:
          "Hapus Transaksi?",

        text:
          "Data transaksi yang dihapus tidak dapat dikembalikan.",

        icon:
          "warning",

        showCancelButton:
          true,

        confirmButtonText:
          "Ya, Hapus",

        cancelButtonText:
          "Batal",

        confirmButtonColor:
          "#ef4444",

        cancelButtonColor:
          "#64748b",

      });



    if (!result.isConfirmed) {

      return;

    }



    try {


      await axios.delete(
        `${API_TRANSACTION}/${id}`
      );



      await Swal.fire({

        icon:
          "success",

        title:
          "Berhasil",

        text:
          "Transaksi berhasil dihapus.",

        confirmButtonColor:
          "#2563eb",

      });



      await refreshData();



    } catch (err) {


      console.error(
        "Delete Transaction Error :",
        err
      );



      Swal.fire({

        icon:
          "error",

        title:
          "Gagal",

        text:
          "Transaksi gagal dihapus.",

        confirmButtonColor:
          "#2563eb",

      });


    }


  };





  /* ========================================
     RENDER
  ======================================== */

  return (

    <MainLayout title="History">


      <div className="history-container">



        {/* ========================================
            HERO SECTION
        ======================================== */}


        <section className="history-hero">


          <div className="history-hero-left">


            <div className="history-hero-icon">

              <History size={34} />

            </div>



            <div>


              <h1 className="history-title">

                Transaction History

              </h1>



              <p className="history-subtitle">

                Melihat seluruh riwayat transaksi
                restoran, detail pembayaran,
                dan aktivitas transaksi kasir.

              </p>



            </div>



          </div>



        </section>





        {/* ========================================
            TOOLBAR
        ======================================== */}


        <section className="history-toolbar">


          <div className="history-search">


            <Search size={18} />


            <input

              type="text"

              placeholder="Cari ID transaksi, total, pembayaran..."

              value={search}

              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }

            />


          </div>





          <button

            type="button"

            className="history-refresh"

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


        <section className="history-info">


          <div>


            Total Transaksi :


            <strong>

              {" "}

              {filteredTransactions.length}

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


        <section className="history-table-card">


          <table className="history-table">


            <thead>


              <tr>


                <th width="70">

                  No

                </th>



                <th>

                  ID Transaksi

                </th>



                <th>

                  Tanggal

                </th>



                <th>

                  Total

                </th>



                <th>

                  Bayar

                </th>



                <th>

                  Kembalian

                </th>



                <th width="220">

                  Aksi

                </th>



              </tr>


            </thead>



            <tbody>


              {loading && (

                <tr>

                  <td
                    colSpan="7"
                    className="table-loading"
                  >

                    Mengambil data transaksi...

                  </td>

                </tr>

              )}



              {!loading && error && (

                <tr>

                  <td
                    colSpan="7"
                    className="table-error"
                  >

                    {error}

                  </td>

                </tr>

              )}



              {!loading &&
                !error &&
                currentTransactions.length === 0 && (

                <tr>

                  <td
                    colSpan="7"
                    className="table-empty"
                  >

                    Belum ada transaksi.

                  </td>

                </tr>

              )}



              {!loading &&
                !error &&
                currentTransactions.map(
                  (trx, index) => (

                  <tr key={trx.id}>


                    <td>

                      {startIndex + index + 1}

                    </td>



                    <td>


                      <div className="history-id">


                        <Receipt size={18} />


                        <strong>

                          TRX-{trx.id}

                        </strong>


                      </div>


                    </td>



                    <td>

                      {trx.tanggal
                        ? new Date(
                            trx.tanggal
                          )
                          .toLocaleDateString(
                            "id-ID"
                          )
                        : "-"
                      }

                    </td>



                    <td>

                      {formatRupiah(
                        trx.total
                      )}

                    </td>



                    <td>

                      {formatRupiah(
                        trx.bayar
                      )}

                    </td>



                    <td>

                      {formatRupiah(
                        trx.kembalian
                      )}

                    </td>



                    <td>


 <div className="history-actions">


  <button
    type="button"
    className="history-detail-button"
    onClick={() =>
      openDetail(trx.id)
    }
  >

    <Eye size={16} />

    <span>
      Detail
    </span>

  </button>




  <button
    type="button"
    className="history-delete-button"
    onClick={() =>
      deleteTransaction(trx.id)
    }
  >

    <Trash2 size={16} />

    <span>
      Hapus
    </span>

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


        <section className="history-pagination">


          <button

            className="pagination-button"

            disabled={
              currentPage === 1
            }

            onClick={() =>
              setCurrentPage(
                (prev) => prev - 1
              )
            }

          >

            Sebelumnya

          </button>




          <div className="pagination-number">


            {Array.from(

              {
                length: totalPages
              },

              (_, index) => (

                <button

                  key={index}

                  className={
                    currentPage === index + 1
                      ? "page-active"
                      : ""
                  }

                  onClick={() =>
                    setCurrentPage(
                      index + 1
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
              currentPage === totalPages
            }

            onClick={() =>
              setCurrentPage(
                (prev) => prev + 1
              )
            }

          >

            Selanjutnya

          </button>



        </section>






        {/* ========================================
            DETAIL MODAL
        ======================================== */}


        {showDetail && detailData && (


          <div className="history-modal-overlay">


  <div className="history-modal-container">


  <div className="history-modal-header">

    <div className="history-modal-title">

      <Receipt size={24}/>

      <h2>
        Detail Transaksi
      </h2>

    </div>


    <button
      className="history-modal-close"
      onClick={closeDetail}
    >
      ×
    </button>


  </div>




  <div className="history-modal-body">


    <div className="transaction-summary">


      <div className="summary-item">

        <span>
          ID Transaksi
        </span>

        <strong>
          TRX-{detailData.id}
        </strong>

      </div>



      <div className="summary-item">

        <span>
          Total
        </span>

        <strong>
          {formatRupiah(detailData.total)}
        </strong>

      </div>



      <div className="summary-item">

        <span>
          Pembayaran
        </span>

        <strong>
          {formatRupiah(detailData.bayar)}
        </strong>

      </div>



      <div className="summary-item">

        <span>
          Kembalian
        </span>

        <strong>
          {formatRupiah(detailData.kembalian)}
        </strong>

      </div>


    </div>





    <div className="detail-menu-section">


      <h3>
        Daftar Pesanan
      </h3>



      <div className="history-detail-list">


        {detailData.items?.map(
          (item) => (

          <div
            key={item.id}
            className="history-detail-item"
          >


            <div>

              <strong>
                {item.nama_menu}
              </strong>


              <span>
                Jumlah: {item.qty}
              </span>

            </div>



            <strong>
              {formatRupiah(
                item.subtotal
              )}
            </strong>


          </div>


        ))}


      </div>


    </div>


  </div>





  <div className="history-modal-footer">


    <button

      className="history-close-button"

      onClick={closeDetail}

    >

      Tutup

    </button>


  </div>


</div>



            </div>



        )}



      </div>



    </MainLayout>


  );


}