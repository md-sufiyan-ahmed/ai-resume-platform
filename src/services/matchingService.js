function calculateSkillMatch(resumeSkills = [], jobSkills = []) {

    const normalizedResumeSkills = [
        ...new Set(
            resumeSkills
                .filter(skill => typeof skill === "string" && skill.trim() !== "")
                .map(skill => skill.toLowerCase().trim())
        )
    ];

    const normalizedJobSkills = [
        ...new Set(
            jobSkills
                .filter(skill => typeof skill === "string" && skill.trim() !== "")
                .map(skill => skill.toLowerCase().trim())
        )
    ];

    const matchedSkills = normalizedJobSkills.filter(
        skill => normalizedResumeSkills.includes(skill)
    );

    const totalJobSkills = normalizedJobSkills.length;

    const matchPercentage = totalJobSkills === 0
        ? 0
        : (matchedSkills.length / totalJobSkills) * 100;

    return {
        matchedSkills,
        totalJobSkills,
        matchedCount: matchedSkills.length,
        matchPercentage
    };
}


function calculateCosineSimilarity(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length) {
        throw new Error("Vectors must have the same dimensions");
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];

        magnitudeA += vectorA[i] * vectorA[i];

        magnitudeB += vectorB[i] * vectorB[i];
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) {
        return 0;
    }

    return dotProduct / (magnitudeA * magnitudeB);
}


function calculateHybridScore(skillMatchPercentage, semanticSimilarity) {
    const semanticPercentage = Math.max(
        0,
        Math.min(100, semanticSimilarity * 100)
    );

    const hybridScore =
        (0.6 * skillMatchPercentage) +
        (0.4 * semanticPercentage);

    return Number(hybridScore.toFixed(2));
}

function rankJobs(jobs) {
    return [...jobs].sort((a, b) => b.matchScore - a.matchScore);
}

module.exports = {
    calculateSkillMatch,
    calculateCosineSimilarity,
    calculateHybridScore,
    rankJobs
};