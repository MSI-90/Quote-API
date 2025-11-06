const { DataTypes } = require('sequelize');
const sequelise = require('../config/database');

const Category = sequelise.define('Category', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
});

module.exports = Category;