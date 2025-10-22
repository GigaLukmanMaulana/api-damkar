// src/models/KunjunganEdukasi.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const KunjunganEdukasi = sequelize.define('KunjunganEdukasi', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    namaSekolah: DataTypes.STRING,
    pjSekolah: DataTypes.STRING,
    kontakPj: DataTypes.STRING,
    jadwalDiajukan: DataTypes.DATE,
    jumlahPeserta: DataTypes.INTEGER,
    status: {
        type: DataTypes.ENUM('Diajukan', 'Disetujui', 'Ditolak', 'Terlaksana'),
        defaultValue: 'Diajukan',
    },
}, {
    tableName: 'kunjungan_edukasi',
    timestamps: true,
});

module.exports = KunjunganEdukasi;