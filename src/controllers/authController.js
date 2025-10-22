// src/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Fungsi untuk generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.registerUser = async (req, res) => {
    // 1. GUNAKAN BLOK TRY...CATCH
    try {
        const { name, email, password } = req.body;

        // Validasi input sederhana
        if (!name || !email || !password) {
            // Jika ada data yang kurang, kirim respons error dan berhenti
            return res.status(400).json({ message: 'Please enter all fields' });
        }

        // Cek jika user sudah ada
        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            // Jika user sudah ada, kirim respons error dan berhenti
            return res.status(400).json({ message: 'User already exists' });
        }

        // Buat user baru (password akan di-hash otomatis oleh hook di model)
        const user = await User.create({
            name,
            email,
            password,
            role: 'Masyarakat' // Set default role sebagai 'Masyarakat'
        });

        // Jika user berhasil dibuat, kirim respons sukses dengan token
        if (user) {
            res.status(201).json({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role, // Set default role jika tidak ada
                token: generateToken(user.id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }

    } catch (error) {
        // 2. JIKA TERJADI ERROR APA PUN DI DALAM BLOK 'TRY', BLOK INI AKAN MENANGKAPNYA
        console.error(error); // Tampilkan error di console server untuk debugging
        // 3. KIRIM RESPONS ERROR KE CLIENT
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Cari user berdasarkan email menggunakan Sequelize
        const user = await User.findOne({ where: { email } });

        if (user && (await user.matchPassword(password))) {
            res.json({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user.id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// PUT /users/:id
exports.updateUser = async (req, res) => {
    try {
        // 1. Ambil ID user dari parameter URL
        const { id } = req.params;

        // 2. Ambil data baru dari body request
        const { name, email, password, role } = req.body;

        // 3. Cari user di database berdasarkan ID
        const user = await User.findByPk(id);

        // Jika user tidak ditemukan, kirim error 404
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User tidak ditemukan.',
            });
        }

        // 4. Update data user
        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;

        // Jika ada password baru di body, hash password tersebut
        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        // 5. Simpan perubahan ke database
        await user.save();

        // 6. Kirim respons sukses (tanpa mengirim balik password)
        res.status(200).json({
            status: 'success',
            message: 'Data user berhasil diperbarui.',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        // Tangani jika ada error lain (misal: validasi email, etc)
        res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};


// DELETE /users/:id
exports.deleteUser = async (req, res) => {
    try {
        // 1. Ambil ID user dari parameter URL
        const { id } = req.params;

        // 2. Cari user di database
        const user = await User.findByPk(id);

        // Jika user tidak ditemukan, kirim error 404
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User tidak ditemukan.',
            });
        }

        // 3. Hapus user dari database
        await user.destroy();

        // 4. Kirim respons sukses
        res.status(200).json({
            status: 'success',
            message: 'User berhasil dihapus',
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};