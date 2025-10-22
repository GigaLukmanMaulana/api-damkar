// src/routes/edukasiRoutes.js
const express = require("express");
const router = express.Router();
const edukasiController = require("../controllers/edukasiController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// --- Konfigurasi Multer ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "..", "..", "uploads");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath);
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Batasan 5MB
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype.startsWith("image/") ||
      file.mimetype === "application/pdf"
    ) {
      cb(null, true);
    } else {
      cb(null, false);
      req.fileValidationError = "Hanya file gambar atau PDF yang diizinkan.";
    }
  },
});

const uploadMiddleware = (req, res, next) => {
  // Gunakan upload.single('file') karena frontend mengirim file dengan nama 'file'
  upload.single("file")(req, res, (err) => {
    if (req.fileValidationError) {
      return res.status(400).json({ message: req.fileValidationError });
    }
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res
          .status(400)
          .json({ message: "Ukuran file terlalu besar. Maksimal 5MB." });
      }
      return res.status(500).json({ message: err.message });
    } else if (err) {
      return res
        .status(500)
        .json({ message: "Terjadi kesalahan tak terduga saat upload file." });
    }
    next();
  });
};

// Rute yang membutuhkan upload file menggunakan uploadMiddleware
router.post("/", uploadMiddleware, edukasiController.createEdukasi);
router.put("/:id", uploadMiddleware, edukasiController.updateEdukasi);

// Rute tanpa upload file
router.get("/", edukasiController.getAllEdukasi);
router.get("/:id", edukasiController.getEdukasiById);
router.delete("/:id", edukasiController.deleteEdukasi);

module.exports = router;
