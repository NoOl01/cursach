const Router = require("express");
const router = new Router();

const {Cart} = require("../database/models/cart");
const {Product} = require("../database/models/product");

router.post("/", async (req, res) => {
    const cart = await Cart.create();
    return res.json(cart);
})

router.post("/:cartId/add", async (req, res) => {
    const {productId} = req.body;

    const cart = await Cart.findByPk(req.params.cartId);
    const product = await cart.findByPk(productId);

    await cart.addProduct(product);

    return res.json(cart);
})

router.get("/:cartId", async (req, res) => {
    const cart = await Cart.findByPk(req.params.cartId, {
        include: {model: Product},
    });

    return res.json(cart);
})

module.exports = router;