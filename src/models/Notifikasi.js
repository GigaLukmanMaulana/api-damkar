// src/models/Notifikasi.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Notifikasi = sequelize.define('Notifikasi', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    judul: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    isiPesan: {
        type: DataTypes.TEXT,
    },
}, {
    tableName: 'notifikasi',
    timestamps: true,
    createdAt: 'timestamp',
    updatedAt: false,
});

module.exports = Notifikasi;