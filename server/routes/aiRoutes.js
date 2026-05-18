
const express = require("express");
const router = express.Router();

const {recommendation} = require("../controllers/aiController");

router.post("/recommend", recommendation);

module.exports = router;
