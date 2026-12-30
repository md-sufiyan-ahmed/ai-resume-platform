
const express = require("express");

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Admin-only routes
router.post("/", protect, authorizeRoles("admin"), createJob);
router.put("/:id", protect, authorizeRoles("admin"), updateJob);
router.delete("/:id", protect, authorizeRoles("admin"), deleteJob);

module.exports = router;
