// src/models/LaporanLapangan.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LaporanLapangan = sequelize.define('LaporanLapangan', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    jumlahKorban: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    estimasiKerugian: {
        type: DataTypes.DOUBLE,
    },
    dugaanPenyebab: {
        type: DataTypes.STRING,
    },
    catatan: {
        type: DataTypes.TEXT,
    },
}, {
    tableName: 'laporan_lapangan',
    timestamps: true,
});

module.exports = LaporanLapangan;