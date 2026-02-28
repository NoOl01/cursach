const express = require('express');
const cors = require('cors');
const sequelize = require('./database/db');

const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');
const cartRoutes = require('./routes/cart.routes');

const app = express();
const path = require('path');

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);

app.use("/images", express.static(path.join(__dirname, 'images')));

const PORT = 5000;

async function start() {
    try {
        await sequelize.authenticate();
        console.log("db connection successful");

        await sequelize.sync();

        app.listen(PORT, () => console.log("server started on port: " + PORT));
    } catch (e) {
        console.error(e);
    }
}

start();