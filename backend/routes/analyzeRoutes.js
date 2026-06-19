const express = require("express");

const router = express.Router();

const {
  analyzeRepo,
} = require("../controllers/analyzeController");

router.post("/analyze", analyzeRepo);
router.post("/predict", analyzeRepo);

module.exports = router;