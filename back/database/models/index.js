const sequelize = require('../db');

const Product = require('./product');
const Category= require('./category');
const Cart = require('./cart');

Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

Cart.belongsToMany(Product, { through: "CartProducts" });
Product.belongsToMany(Cart, { through: "CartProducts" });

module.exports = {
    Product,
    Category,
    Cart,
};