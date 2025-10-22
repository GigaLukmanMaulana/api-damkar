// src/models/Tugas.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Tugas = sequelize.define('Tugas', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    waktuDisposisi: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    waktuTiba: {
        type: DataTypes.DATE,
    },
    waktuSelesai: {
        type: DataTypes.DATE,
    },
}, {
    tableName: 'tugas',
    timestamps: false,
});

module.exports = Tugas;
