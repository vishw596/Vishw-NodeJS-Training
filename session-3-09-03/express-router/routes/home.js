const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).send("Welcome to express!");
});

router.get("/about", (req, res) => {
    res.status(200).json({ name: 'My API', version: '1.0' });
});

module.exports = router;
