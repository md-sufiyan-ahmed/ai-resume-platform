const mongoose = require("mongoose");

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

        // Get job recommendations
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