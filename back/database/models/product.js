const {DataTypes} = require("sequelize");
const sequelize = require("../db");

const Product = sequelize.define("Product", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    price: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    photo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    size: DataTypes.ARRAY(DataTypes.STRING),
    composition: DataTypes.STRING,
    color: DataTypes.STRING,
    gender: DataTypes.STRING,
    hasSleeves: DataTypes.BOOLEAN,
    print: DataTypes.BOOLEAN,
})

module.exports = Product