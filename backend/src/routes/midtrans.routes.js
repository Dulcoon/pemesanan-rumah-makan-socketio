const express = require("express");
const router = express.Router();
const { handleCallback } = require("../controllers/midtrans.controller");

router.post("/callback", handleCallback);

module.exports = router;
