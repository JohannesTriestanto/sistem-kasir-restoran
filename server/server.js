const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

// ========================================
// Import Routes
// ========================================
const categoryRoutes = require("./routes/categoryRoutes");
const menuRoutes = require("./routes/menuRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();

// ========================================
// Middleware
// ========================================
app.use(cors());

app.use(
express.json({
limit: "10mb",
})
);

app.use(
express.urlencoded({
extended: true,
})
);

// ========================================
// Static Files
// ========================================
app.use(
"/uploads",
express.static("uploads")
);

// ========================================
// Root Route
// ========================================
app.get("/", (req, res) => {
res.status(200).json({
success: true,
message: "Restaurant POS API Running...",
version: "1.0.0",
});
});

// ========================================
// API Routes
// ========================================
app.use(
"/api/categories",
categoryRoutes
);

app.use(
"/api/menus",
menuRoutes
);

app.use(
"/api/transactions",
transactionRoutes
);

// ========================================
// 404 Handler
// ========================================
app.use((req, res) => {
res.status(404).json({
success: false,
message: "Route tidak ditemukan",
});
});

// ========================================
// Start Server
// ========================================
const PORT = process.env.PORT || 5000;

pool
.connect()
.then((client) => {
console.log("✅ PostgreSQL Connected");


client.release();

app.listen(PORT, () => {
  console.log(
    `🚀 Server berjalan di http://localhost:${PORT}`
  );
});


})
.catch((err) => {
console.error(
"❌ Gagal terhubung ke PostgreSQL"
);


console.error(err.message);

process.exit(1);


});
