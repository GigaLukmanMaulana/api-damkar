// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const { registerUser, loginUser, updateUser, deleteUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Setup multer untuk menangani file di memori, bukan menyimpannya ke disk
const upload = multer({ storage: multer.memoryStorage() });

// Routes registrasi dan login (tidak berubah)
router.post('/register', registerUser);
router.post('/login', loginUser);
router.put('/user/:id', protect, updateUser);
router.delete('/user/:id', protect, deleteUser);

// Route profil (tidak berubah)
router.get('/profile', protect, (req, res) => {
    res.status(200).json(req.user);
});


// BARU: Route untuk laporan suara yang diproteksi
router.post('/laporan-suara', protect, upload.single('audio'), async (req, res) => {
    try {
        // 1. Validasi: Pastikan ada file yang di-upload
        if (!req.file) {
            return res.status(400).json({ message: 'File audio tidak ditemukan.' });
        }

        // 2. Siapkan data untuk dikirim ke Server B (AI Server)
        const form = new FormData();
        form.append('audio', req.file.buffer, { filename: 'laporan.webm' });
        form.append('latitude', req.body.latitude);
        form.append('longitude', req.body.longitude);
        
        // Tambahkan info user yang sudah divalidasi oleh middleware 'protect'
        form.append('userId', req.user.id); 
        form.append('userName', req.user.name);

        // 3. Teruskan request ke Server B menggunakan axios
        console.log('Meneruskan request ke AI Server...');
        const aiServerResponse = await axios.post(
            // V PASTIKAN BARIS INI 100% BENAR V
            'http://localhost:5001/api/laporan-suara', // URL Server B (AI Server)
            form,
            { headers: { ...form.getHeaders() } }
        );

        // 4. Kirim kembali respons dari Server B ke frontend
        res.status(aiServerResponse.status).json(aiServerResponse.data);

    } catch (error) {
        console.error('Error saat meneruskan request ke AI Server:', error.response ? error.response.data : error.message);
        // Kirim error yang relevan ke frontend
        const status = error.response ? error.response.status : 500;
        const message = error.response ? error.response.data : { message: 'Gagal menghubungi server pemrosesan AI.' };
        res.status(status).json(message);
    }
});

module.exports = router;