const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "store",
    "postgres",
    "1234qwe4321",
    {
        host: "localhost",
        dialect: "postgres",
        port: 5432,
    }
);

module.exports = sequelize;