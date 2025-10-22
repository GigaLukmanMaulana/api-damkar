// app.js (Entry Point Utama)
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const http = require("http"); // Diperlukan untuk Socket.IO
const socketIo = require("socket.io");

// Muat env vars
dotenv.config();

// ==========================================================
// 1. KONFIGURASI DATABASE
const { connectDB } = require("./src/config/db");
connectDB();
// ==========================================================

const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================================
// 2. IMPOR ROUTE
// Asumsi Anda telah membuat semua file route di src/routes/
const authRoutes = require("./src/routes/authRoutes");
const edukasiRoutes = require("./src/routes/edukasiRoutes");
// const userRoutes = require("./src/routes/userRoutes");
// const insidenRoutes = require("./src/routes/insidenRoutes");
// const laporanRoutes = require("./src/routes/laporanRoutes");
// const tugasRoutes = require("./src/routes/tugasRoutes");
// const laporanLapanganRoutes = require("./src/routes/laporanLapanganRoutes");
// const dokumentasiRoutes = require("./src/routes/dokumentasiRoutes");
// const kunjunganEdukasiRoutes = require("./src/routes/kunjunganEdukasiRoutes");
// const lokasiRawanRoutes = require("./src/routes/lokasiRawanRoutes");
// const notifikasiRoutes = require("./src/routes/notifikasiRoutes");
// ==========================================================

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Menyajikan file statis dari folder 'uploads'
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==========================================================
// 3. DAFTARKAN ROUTE
app.use("/api/auth", authRoutes);
app.use("/api/edukasi", edukasiRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/insiden", insidenRoutes);
// app.use("/api/laporan", laporanRoutes);
// app.use("/api/tugas", tugasRoutes);
// app.use("/api/laporan-lapangan", laporanLapanganRoutes);
// app.use("/api/dokumentasi", dokumentasiRoutes);
// app.use("/api/kunjungan-edukasi", kunjunganEdukasiRoutes);
// app.use("/api/lokasi-rawan", lokasiRawanRoutes);
// app.use("/api/notifikasi", notifikasiRoutes);
// ==========================================================

// Route sederhana untuk tes
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Membuat server HTTP dari instance Express
const server = http.createServer(app);

// Menjalankan server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Inisialisasi Socket.IO
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Menangani koneksi WebSocket
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("sendMessage", (message) => {
    console.log("Message from client:", message);
    io.emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
