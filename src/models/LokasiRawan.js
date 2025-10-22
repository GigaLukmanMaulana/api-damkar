// src/models/LokasiRawan.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LokasiRawan = sequelize.define('LokasiRawan', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    namaLokasi: DataTypes.STRING,
    latitude: DataTypes.DOUBLE,
    longitude: DataTypes.DOUBLE,
    deskripsi: DataTypes.TEXT,
}, {
    tableName: 'lokasi_rawan',
    timestamps: true,
});

module.exports = LokasiRawan;