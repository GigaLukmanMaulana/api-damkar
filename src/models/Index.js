// src/models/index.js
const { sequelize } = require('../config/db');
const User = require('./User');
const Laporan = require('./Laporan');
const Insiden = require('./Insiden');
const Tugas = require('./Tugas');
const LaporanLapangan = require('./LaporanLapangan');
const Dokumentasi = require('./Dokumentasi');
const KunjunganEdukasi = require('./KunjunganEdukasi');
const LokasiRawan = require('./LokasiRawan');
const Notifikasi = require('./Notifikasi');
const Edukasi = require('./Edukasi');

// Definisikan semua asosiasi di sini
// User Associations
User.hasMany(Laporan, { as: 'laporanDibuat', foreignKey: 'pelaporId' });
User.hasMany(KunjunganEdukasi, { as: 'kunjunganDibuat', foreignKey: 'pemohonId' });
User.hasMany(Insiden, { as: 'insidenDikelola', foreignKey: 'adminId' });
User.hasMany(Edukasi, { as: 'edukasiDibuat', foreignKey: 'adminId' });
User.hasMany(Notifikasi, { foreignKey: 'userId' });

// Laporan Associations
Laporan.belongsTo(User, { as: 'pelapor', foreignKey: 'pelaporId' });
Laporan.belongsTo(Insiden, { foreignKey: 'insidenId' });
Laporan.hasMany(Dokumentasi, { foreignKey: 'laporanId' });

// Insiden Associations
Insiden.belongsTo(User, { as: 'adminPengelola', foreignKey: 'adminId' });
Insiden.hasMany(Laporan, { foreignKey: 'insidenId' });
Insiden.hasMany(Tugas, { foreignKey: 'insidenId' });

// Tugas Associations
Tugas.belongsTo(Insiden, { foreignKey: 'insidenId' });
Tugas.hasOne(LaporanLapangan, { foreignKey: 'tugasId' });

// LaporanLapangan Associations
LaporanLapangan.belongsTo(Tugas, { foreignKey: 'tugasId' });

// Dokumentasi Associations
Dokumentasi.belongsTo(Laporan, { foreignKey: 'laporanId' });

// KunjunganEdukasi Associations
KunjunganEdukasi.belongsTo(User, { as: 'pemohon', foreignKey: 'pemohonId' });

// Notifikasi Associations
Notifikasi.belongsTo(User, { foreignKey: 'userId' });

// Edukasi Associations
Edukasi.belongsTo(User, { as: 'pembuat', foreignKey: 'adminId' });

// Many-to-Many: Tugas <-> Petugas (User)
const Penugasan = sequelize.define('Penugasan', {}, { timestamps: false });
User.belongsToMany(Tugas, { through: Penugasan, as: 'tugasDitugaskan', foreignKey: 'petugasId' });
Tugas.belongsToMany(User, { through: Penugasan, as: 'petugasDitugaskan', foreignKey: 'tugasId' });


// Ekspor semua model dan instance sequelize
module.exports = {
    sequelize,
    User,
    Laporan,
    Insiden,
    Tugas,
    LaporanLapangan,
    Dokumentasi,
    KunjunganEdukasi,
    LokasiRawan,
    Notifikasi,
    Edukasi,
    Penugasan,
};