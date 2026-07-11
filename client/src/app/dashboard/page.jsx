"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import "./dashboard.css";
import MainLayout from "@/components/layout/MainLayout";

import {
  UtensilsCrossed,
  Tags,
  ShoppingCart,
  Wallet,
  Receipt,
  AlertTriangle,
} from "lucide-react";


export default function DashboardPage() {


  /* ========================================
     API ENDPOINT
  ======================================== */

  const API_MENU =
    "http://localhost:5000/api/menus";


  const API_CATEGORY =
    "http://localhost:5000/api/categories";


  const API_TRANSACTION =
    "http://localhost:5000/api/transactions";



  /* ========================================
     STATE
  ======================================== */


  const [stats,setStats] = useState({

    totalMenu:0,

    totalKategori:0,

    transaksiHariIni:0,

    pendapatanHariIni:0,

  });



  const [transactions,setTransactions] =
    useState([]);



  const [lowStock,setLowStock] =
    useState([]);



  const [loading,setLoading] =
    useState(true);




  /* ========================================
     FORMAT RUPIAH
  ======================================== */


  const formatRupiah = (value)=>{

    return new Intl.NumberFormat(
      "id-ID",
      {
        style:"currency",
        currency:"IDR",
        minimumFractionDigits:0,
      }
    ).format(
      Number(value || 0)
    );

  };




  /* ========================================
     FETCH DASHBOARD DATA
  ======================================== */


  const fetchDashboard = async()=>{


    try{


      setLoading(true);



      const [

        menuResponse,

        categoryResponse,

        transactionResponse

      ] = await Promise.all([


        axios.get(API_MENU),


        axios.get(API_CATEGORY),


        axios.get(API_TRANSACTION)


      ]);





      const menus =
        Array.isArray(menuResponse.data)
          ? menuResponse.data
          : [];



      const categories =
        Array.isArray(categoryResponse.data)
          ? categoryResponse.data
          : [];



      const trx =
        Array.isArray(transactionResponse.data)
          ? transactionResponse.data
          : [];





      /*
        Transaksi terbaru
      */

      setTransactions(
        trx.slice(0,4)
      );





      /*
        Stok menipis
      */


      const stockWarning =
        menus.filter(
          (item)=>
            Number(item.stok)<=5
        );


      setLowStock(
        stockWarning.slice(0,4)
      );






      /*
        Hitung transaksi hari ini
      */


      const today =
        new Date()
        .toLocaleDateString(
          "id-ID"
        );



      const todayTransaction =
        trx.filter((item)=>{


          if(!item.tanggal)
            return false;



          const transactionDate =
            new Date(
              item.tanggal
            )
            .toLocaleDateString(
              "id-ID"
            );



          return (
            transactionDate === today
          );


        });





      const income =
        todayTransaction.reduce(
          (total,item)=>{

            return (
              total +
              Number(item.total || 0)
            );

          },
          0
        );





      setStats({

        totalMenu:
          menus.length,


        totalKategori:
          categories.length,


        transaksiHariIni:
          todayTransaction.length,


        pendapatanHariIni:
          income,


      });




    }
    catch(error){


      console.error(
        "Dashboard Error :",
        error
      );


    }
    finally{


      setLoading(false);


    }



  };





  /* ========================================
     LOAD DATA
  ======================================== */


  useEffect(()=>{

    fetchDashboard();

  },[]);





  return (


    <MainLayout title="Dashboard">


      <div className="dashboard-container">



        {/* ========================================
            HERO
        ======================================== */}


        <div className="dashboard-hero">


          <div>


            <h1 className="dashboard-hero-title">

              Dashboard Kasir Restoran

            </h1>



            <p className="dashboard-hero-subtitle">

              Pantau aktivitas restoran,
              transaksi, stok menu, dan
              pendapatan harian dalam satu halaman.

            </p>


          </div>


        </div>






        {/* ========================================
            STATISTIK
        ======================================== */}



        <div className="dashboard-stats">



          <div className="dashboard-stat-card">


            <div className="dashboard-stat-icon dashboard-icon-blue">

              <UtensilsCrossed size={24}/>

            </div>



            <div>


              <p className="dashboard-stat-label">

                Total Menu

              </p>



              <h3 className="dashboard-stat-value">

                {loading
                  ? "..."
                  : stats.totalMenu}

              </h3>


            </div>



          </div>






          <div className="dashboard-stat-card">


            <div className="dashboard-stat-icon dashboard-icon-green">

              <Tags size={24}/>

            </div>



            <div>


              <p className="dashboard-stat-label">

                Total Kategori

              </p>



              <h3 className="dashboard-stat-value">

                {loading
                  ? "..."
                  : stats.totalKategori}

              </h3>


            </div>



          </div>






          <div className="dashboard-stat-card">


            <div className="dashboard-stat-icon dashboard-icon-orange">

              <ShoppingCart size={24}/>

            </div>



            <div>


              <p className="dashboard-stat-label">

                Transaksi Hari Ini

              </p>



              <h3 className="dashboard-stat-value">

                {loading
                  ? "..."
                  : stats.transaksiHariIni}

              </h3>


            </div>



          </div>






          <div className="dashboard-stat-card">


            <div className="dashboard-stat-icon dashboard-icon-purple">

              <Wallet size={24}/>

            </div>



            <div>


              <p className="dashboard-stat-label">

                Pendapatan Hari Ini

              </p>



              <h3 className="dashboard-stat-value">

                {loading
                  ? "..."
                  : formatRupiah(
                      stats.pendapatanHariIni
                    )}

              </h3>


            </div>



          </div>



        </div>








        {/* ========================================
            CONTENT
        ======================================== */}



        <div className="dashboard-content">






          {/* TRANSAKSI TERBARU */}


          <div className="dashboard-card">


            <div className="dashboard-card-header">

              <Receipt size={20}/>

              <h2>

                Transaksi Terbaru

              </h2>


            </div>




            <div className="dashboard-list">


              {
                transactions.length === 0 ? (

                  <div className="dashboard-list-item">

                    <span>
                      Belum ada transaksi
                    </span>

                  </div>


                ) : (


                  transactions.map((trx)=>(


                    <div
                      className="dashboard-list-item"
                      key={trx.id}
                    >


                      <span>

                        TRX-{trx.id}

                      </span>



                      <strong>

                        {formatRupiah(
                          trx.total
                        )}

                      </strong>



                    </div>


                  ))


                )
              }



            </div>



          </div>









          {/* STOK MENIPIS */}


          <div className="dashboard-card">


            <div className="dashboard-card-header">


              <AlertTriangle size={20}/>


              <h2>

                Stok Menipis

              </h2>



            </div>





            <div className="dashboard-list">



              {
                lowStock.length === 0 ? (


                  <div className="dashboard-list-item">

                    <span>

                      Semua stok aman

                    </span>


                  </div>



                ) : (


                  lowStock.map((item)=>(


                    <div

                      className="dashboard-list-item"

                      key={item.id}

                    >


                      <span>

                        {item.nama_menu}

                      </span>



                      <strong>

                        {item.stok}

                      </strong>


                    </div>


                  ))


                )
              }



            </div>



          </div>





        </div>






      </div>



    </MainLayout>


  );


}