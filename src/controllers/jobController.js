const Job = require("../models/Job");
const mongoose = require("mongoose");

async function createJob(req, res) {
    try {
        const {
            title,
            company,
            skills,
            experience,
            location,
            description
        } = req.body;

        const savedJob = await Job.create({
            title,
            company,
            skills,
            experience,
            location,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job: savedJob
        });

    } catch (error) {
        console.error("Job creation error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job data",
                errors: Object.values(error.errors).map(
                    err => err.message
                )
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create job"
        });
    }
}
async function getAllJobs(req, res) {
    try {
        const jobs = await Job.find();

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs: jobs
        });

    } catch (error) {
        console.error("Get all jobs error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch jobs"
        });
    }
}

async function getJobById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            job: job
        });

    } catch (error) {
        console.error("Get job by ID error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch job"
        });
    }
}

async function updateJob(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedJob) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job: updatedJob
        });

    } catch (error) {
        console.error("Update job error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job data"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update job"
        });
    }
}

async function deleteJob(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        const deletedJob = await Job.findByIdAndDelete(id);

        if (!deletedJob) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        console.error("Delete job error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete job"
        });
    }
}

module.exports = {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
};