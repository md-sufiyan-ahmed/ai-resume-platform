
const mongoose = require("mongoose");
const Resume = require("../models/Resume");

const {
    extractResumeText
} = require("../services/resumeService");

const {
    analyzeResume
} = require("../services/resumeAnalysisService");


async function uploadResume(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No resume uploaded"
            });
        }

        const extractedText = await extractResumeText(req.file);

        if (!extractedText || extractedText.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Could not extract readable text from the resume"
            });
        }

        const analyzedResume = await analyzeResume(extractedText);

        // Associate resume with logged-in user
        const savedResume = await Resume.create({
            ...analyzedResume,
            user: req.user.id
        });

        return res.status(200).json({
            success: true,
            message: "Resume uploaded, extracted and analyzed successfully",
            resumeId: savedResume._id,
            filename: req.file.originalname,
            text: extractedText,
            resume: savedResume
        });

    } catch (error) {
        console.error("Resume processing error:", error);

        if (error.status === 503) {
            return res.status(503).json({
                success: false,
                message: "Resume analysis service is temporarily unavailable. Please try again later."
            });
        }

        if (error.status === 429) {
            return res.status(429).json({
                success: false,
                message: "Resume analysis rate limit exceeded. Please try again later."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to process resume. Please try again."
        });
    }
}


async function getResumeById(req, res) {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resume ID"
            });
        }

        // Find resume belonging to logged-in user
        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Resume retrieved successfully",
            resume
        });

    } catch (error) {
        console.error("Resume retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve resume"
        });
    }
}


async function getAllResumes(req, res) {
    try {
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 10);

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid pagination parameters. Page must be a positive integer and limit must be between 1 and 100."
            });
        }

        const skip = (page - 1) * limit;

        // Retrieve only resumes belonging to logged-in user
        const resumes = await Resume.find({
            user: req.user.id
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalResumes = await Resume.countDocuments({
            user: req.user.id
        });

        return res.status(200).json({
            success: true,
            message: "Resumes retrieved successfully",

            pagination: {
                totalResumes,
                totalPages: Math.ceil(totalResumes / limit),
                currentPage: page,
                limit
            },

            count: resumes.length,
            resumes
        });

    } catch (error) {
        console.error("Get all resumes error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve resumes"
        });
    }
}


module.exports = {
    uploadResume,
    getResumeById,
    getAllResumes
};
