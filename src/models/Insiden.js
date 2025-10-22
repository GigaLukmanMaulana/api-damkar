// src/models/Insiden.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Insiden = sequelize.define('Insiden', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    judulInsiden: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    latitude: DataTypes.DOUBLE,
    longitude: DataTypes.DOUBLE,
    jenisKejadian: DataTypes.STRING,
    skalaInsiden: {
        type: DataTypes.ENUM('Kecil', 'Sedang', 'Besar', 'Kritis'),
    },
    statusInsiden: {
        type: DataTypes.ENUM('Investigasi', 'Penanganan', 'Selesai'),
        defaultValue: 'Investigasi',
    },
    timestampSelesai: {
        type: DataTypes.DATE,
    },
}, {
    tableName: 'insiden',
    timestamps: true,
    createdAt: 'timestampDibuat',
    updatedAt: true,
});

module.exports = Insiden;