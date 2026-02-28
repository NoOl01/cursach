const Router = require("express");
const router = new Router();

const {Category} = require("../database/models");

router.get("/", async (req, res) => {
    try{
        const categories = await Category.findAll();
        return res.json(categories);
    }
    catch(e){
        console.error(e);
        return res.status(500).json({error: e});
    }
})

module.exports = router;