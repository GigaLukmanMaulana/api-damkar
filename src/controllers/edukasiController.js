// src/controllers/edukasiController.js
const Edukasi = require("../models/Edukasi");
const fs = require("fs");

// Asumsi server berjalan di http://localhost:5000
const getFileUrl = (req) => {
  return req.file
    ? `http://localhost:${process.env.PORT || 5000}/uploads/${
        req.file.filename
      }`
    : null;
};

// Fungsi utilitas untuk menghapus file lama
const deleteFile = (filePath) => {
  // filePath adalah path absolut ke file yang diunggah
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

// --- C R E A T E ---
exports.createEdukasi = async (req, res) => {
  try {
    const { judul, isiKonten, kategori } = req.body;
    const fileUrl = getFileUrl(req);

    if (!judul || !isiKonten || !kategori) {
      if (req.file) {
        deleteFile(req.file.path);
      }
      return res.status(400).json({
        message: "Judul, Isi Konten, dan Kategori wajib diisi.",
      });
    }

    const newEdukasi = await Edukasi.create({
      judul,
      isiKonten,
      kategori,
      fileUrl,
    });

    res.status(201).json({
      message: "Konten edukasi berhasil dibuat",
      data: newEdukasi,
    });
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.path);
    }
    console.error(error);
    res
      .status(500)
      .json({ message: "Gagal membuat konten edukasi", error: error.message });
  }
};

// --- R E A D A L L ---
exports.getAllEdukasi = async (req, res) => {
  try {
    const edukasiList = await Edukasi.findAll({
      order: [["timestampDibuat", "DESC"]],
    });
    res
      .status(200)
      .json({
        message: "Daftar konten edukasi berhasil diambil",
        data: edukasiList,
      });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Gagal mengambil daftar edukasi",
        error: error.message,
      });
  }
};

// --- R E A D O N E ---
exports.getEdukasiById = async (req, res) => {
  try {
    const edukasi = await Edukasi.findByPk(req.params.id);
    if (!edukasi) {
      return res
        .status(404)
        .json({ message: "Konten edukasi tidak ditemukan" });
    }
    res
      .status(200)
      .json({ message: "Konten edukasi berhasil ditemukan", data: edukasi });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Gagal mengambil konten edukasi",
        error: error.message,
      });
  }
};

// --- U P D A T E ---
exports.updateEdukasi = async (req, res) => {
  try {
    const { judul, isiKonten, kategori } = req.body;
    const edukasiId = req.params.id;

    const oldItem = await Edukasi.findByPk(edukasiId);
    if (!oldItem) {
      if (req.file) {
        deleteFile(req.file.path);
      }
      return res
        .status(404)
        .json({ message: "Konten edukasi tidak ditemukan" });
    }

    const updateData = { judul, isiKonten, kategori };

    if (req.file) {
      // Hapus file lama jika ada dan ada file baru yang diunggah
      if (oldItem.fileUrl) {
        // Perlu menghitung path fisik file lama, ini bergantung pada implementasi Anda.
        // Asumsi sederhana: file lama disimpan dengan nama file di fileUrl setelah 'http://localhost:5000/uploads/'
        const oldFileName = oldItem.fileUrl.split("/").pop();
        const oldFilePath = path.join(
          __dirname,
          "..",
          "..",
          "uploads",
          oldFileName
        );
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }
      updateData.fileUrl = getFileUrl(req);
    } else if (
      req.body.fileUrl === "null" ||
      req.body.fileUrl === "undefined"
    ) {
      // Kasus di mana pengguna memilih untuk menghapus file (diasumsikan dari frontend)
      updateData.fileUrl = null;
    }

    const [updated] = await Edukasi.update(updateData, {
      where: { id: edukasiId },
    });

    if (updated) {
      const updatedEdukasi = await Edukasi.findByPk(edukasiId);
      return res.status(200).json({
        message: "Konten edukasi berhasil diperbarui",
        data: updatedEdukasi,
      });
    }
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.path);
    }
    console.error(error);
    res
      .status(500)
      .json({
        message: "Gagal memperbarui konten edukasi",
        error: error.message,
      });
  }
};

// --- D E L E T E ---
exports.deleteEdukasi = async (req, res) => {
  try {
    const edukasiId = req.params.id;
    const itemToDelete = await Edukasi.findByPk(edukasiId);

    if (!itemToDelete) {
      return res
        .status(404)
        .json({ message: "Konten edukasi tidak ditemukan" });
    }

    // Opsional: Hapus file terkait
    if (itemToDelete.fileUrl) {
      const oldFileName = itemToDelete.fileUrl.split("/").pop();
      const oldFilePath = path.join(
        __dirname,
        "..",
        "..",
        "uploads",
        oldFileName
      );
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    const deleted = await Edukasi.destroy({ where: { id: edukasiId } });

    if (deleted) {
      return res
        .status(204)
        .json({ message: "Konten edukasi berhasil dihapus" });
    }
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        message: "Gagal menghapus konten edukasi",
        error: error.message,
      });
  }
};
