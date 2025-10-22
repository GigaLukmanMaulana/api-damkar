// src/models/Laporan.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Laporan = sequelize.define('Laporan', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    deskripsi: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    latitude: {
        type: DataTypes.DOUBLE,
    },
    longitude: {
        type: DataTypes.DOUBLE,
    },
    jenisKejadian: {
        type: DataTypes.STRING,
    },
    status: {
        type: DataTypes.ENUM('Menunggu Verifikasi', 'Diproses', 'Selesai', 'Ditolak'),
        defaultValue: 'Menunggu Verifikasi',
    },
}, {
    tableName: 'laporan',
    timestamps: true,
    createdAt: 'timestampDibuat',
    updatedAt: false,
});

module.exports = Laporan;