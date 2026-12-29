const Resume = require("../models/Resume");
const Job = require("../models/Job");

const { generateEmbedding } = require("./embeddingService");

const {
    calculateSkillMatch,
    calculateCosineSimilarity,
    calculateHybridScore,
    rankJobs
} = require("./matchingService");

const {
    formatResumeText,
    formatJobText
} = require("./textFormatter");

async function getJobRecommendations(resumeId) {

    // Find resume in MongoDB
    const resume = await Resume.findById(resumeId);

    if (!resume) {
        throw new Error("Resume not found");
    }

    // Fetch all available jobs
    const jobs = await Job.find();

    if (jobs.length === 0) {
        return [];
    }
    
    // Format resume data into text
    const resumeText = formatResumeText(resume);

    // Generate resume embedding
    const resumeVector = await generateEmbedding(resumeText);

    // Store matching results
    const recommendations = [];

    // Process each job
    for (const job of jobs) {

        // Format job data into text
        const jobText = formatJobText(job);

        // Generate job embedding
        const jobVector = await generateEmbedding(jobText);

        // Calculate skill matching
        const skillResult = calculateSkillMatch(
            resume.skills,
            job.skills
        );

        // Calculate semantic similarity
        const semanticSimilarity = calculateCosineSimilarity(
            resumeVector,
            jobVector
        );

        // Calculate final hybrid score
        const matchScore = calculateHybridScore(
            skillResult.matchPercentage,
            semanticSimilarity
        );

        // Store job and matching information
        recommendations.push({
            job,
            matchedSkills: skillResult.matchedSkills,
            skillMatchPercentage: Number(
                skillResult.matchPercentage.toFixed(2)
            ),
            semanticSimilarity: Number(
                (semanticSimilarity * 100).toFixed(2)
            ),
            matchScore
        });   
    }
    
    // Rank jobs by matching score
    const rankedRecommendations = rankJobs(recommendations);
    
    // Return ranked recommendations
    return rankedRecommendations;     
}
module.exports = {
    getJobRecommendations
};