// src/models/Dokumentasi.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Dokumentasi = sequelize.define('Dokumentasi', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    fileUrl: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    tipeFile: {
        type: DataTypes.ENUM('Gambar', 'Video', 'Dokumen'),
        defaultValue: 'Gambar',
    },
}, {
    tableName: 'dokumentasi',
    timestamps: true,
    createdAt: 'timestampUpload',
    updatedAt: false,
});

module.exports = Dokumentasi;