
const mongoose = require("mongoose");
const Resume = require("../models/Resume");

const {
    getJobRecommendations
} = require("../services/recommendationService");

async function getRecommendations(req, res) {
    try {
        const { resumeId } = req.params;

        // Validate resume ID
        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resume ID"
            });
        }

        // Check whether the resume belongs to the logged-in user
        const resume = await Resume.findOne({
            _id: resumeId,
            user: req.user.id
        }).select("_id");

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        // Generate recommendations for the authorized resume
        const recommendations = await getJobRecommendations(resumeId);

        return res.status(200).json({
            success: true,
            count: recommendations.length,
            recommendations
        });

    } catch (error) {
        if (error.message === "Resume not found") {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        console.error("Matching error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to generate job recommendations"
        });
    }
}

module.exports = {
    getRecommendations
};
