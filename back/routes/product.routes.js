const Router = require("express");
const router = new Router();

const { Product, Category } = require("../database/models");

router.get("/", async (req, res) => {
    try {
        const {size, composition, color, gender, hasSleeves, print} = req.query;

        const where = {};

        if (size) where.gender = size;
        if (composition) where.composition = composition;
        if (color) where.color = color;
        if (gender) where.gender = gender;
        if (hasSleeves) where.sleeves = hasSleeves;
        if (print) where.print = print;

        const products = await Product.findAll({
            where,
            include: Category,
            order: [["id", "ASC"]]
        });

        return res.json(products);
    } catch (e) {
        console.error(e);
        return res.status(500).json({
            error: e.message,
        })
    }
})

router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: Category,
        });

        return res.json(product);
    } catch (e) {
        console.error(e);
        return res.status(500).json({
            error: e.message,
        })
    }
})

module.exports = router;