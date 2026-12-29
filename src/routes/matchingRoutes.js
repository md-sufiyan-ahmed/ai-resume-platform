const express = require("express");

const {
    getRecommendations
} = require("../controllers/matchingController");

const router = express.Router();

router.get("/:resumeId", getRecommendations);

module.exports = router;