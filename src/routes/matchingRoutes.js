const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
    getRecommendations
} = require("../controllers/matchingController");

const router = express.Router();

router.get("/:resumeId", protect, getRecommendations);

module.exports = router;