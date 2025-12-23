const express = require("express");
const router = express.Router();
const controller = require("../controllers/currency.controller");

// REST APIs
router.get("/convert", controller.convertCurrency);
router.get("/rate", controller.exchangeRate);

module.exports = router;
