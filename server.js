// src/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

// [Tambahkan] Import fungsi koneksi database
const { connectDB } = require('./src/config/db.js');

// [Panggil] Koneksi ke database dan sinkronkan model (Wajib agar Sequelize bekerja)
connectDB();

// [Tambahkan] Import routes setelah connectDB dipanggil
const edukasiRoutes = require("./src/routes/edukasiRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware untuk menyajikan file statis dari folder 'uploads'
// Menggunakan '..' karena server.js ada di dalam folder 'src/'
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Definisi Rute API
app.use("/api/edukasi", edukasiRoutes);
app.use("/api/auth", authRoutes);


// Mulai Server
app.get("/", (req, res) => {
  res.send("API Edukasi berjalan!");
});

app.listen(port, () => {
  console.log(`Server backend berjalan di http://localhost:${port}`);
});
