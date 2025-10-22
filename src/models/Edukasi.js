// src/models/Edukasi.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Edukasi = sequelize.define(
  "Edukasi",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    judul: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isiKonten: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    kategori: DataTypes.STRING,
    fileUrl: DataTypes.STRING,
  },
  {
    tableName: "edukasi",
    timestamps: true,
    createdAt: "timestampDibuat",
    updatedAt: "timestampDiubah",
  }
);

module.exports = Edukasi;
