// src/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
    let token;

    // 1. Cek apakah header authorization ada dan dimulai dengan "Bearer"
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 2. Ambil token dari header (setelah kata "Bearer ")
            token = req.headers.authorization.split(' ')[1];

            // 3. Verifikasi token menggunakan JWT_SECRET
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Ambil data user dari database berdasarkan id di dalam token
            //    Kecualikan password agar tidak ikut terkirim
            req.user = await User.findByPk(decoded.id, {
                attributes: { exclude: ['password'] }
            });

            // 5. Lanjutkan ke fungsi controller selanjutnya
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'User role not authorized' });
        }
        next();
    };
};