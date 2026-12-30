
import './JobRecommendations.css'

function JobRecommendations({ recommendations }) {
    if (recommendations.length === 0) {
        return (
            <div className="no-jobs">
                <h3>No matching jobs found</h3>
                <p>Try uploading a resume with more relevant skills.</p>
            </div>
        )
    }

    const bestMatch = Math.max(
        ...recommendations.map(item => item.matchScore)
    )

    const totalMatchedSkills = new Set(
        recommendations.flatMap(item => item.matchedSkills)
    ).size

    return (
        <section className="job-recommendations">

            <div className="recommendations-header">
                <div>
                    <h2>
                        Job Recommendations <span>for You</span>
                    </h2>
                    <p>
                        Here are the best job matches based on your resume,
                        skills, and experience.
                    </p>
                </div>
            </div>

            <div className="recommendation-stats">

                <div className="stat-card">
                    <h3>{recommendations.length}</h3>
                    <p>Matching Jobs</p>
                </div>

                <div className="stat-card">
                    <h3>{bestMatch}%</h3>
                    <p>Best Match</p>
                </div>

                <div className="stat-card">
                    <h3>{totalMatchedSkills}</h3>
                    <p>Skills Matched</p>
                </div>

                <div className="stat-card">
                    <h3>AI-Powered</h3>
                    <p>Resume & Job Matching</p>
                </div>

            </div>

            <div className="jobs-container">

                {recommendations.map((item, index) => (
                    <div className="job-card" key={item.job._id || index}>

                        <div className="job-overview">

                            <div className="job-heading">
                                <div className="company-logo">
                                    {item.job.company?.charAt(0).toUpperCase() || '?'}
                                </div>

                                <div className="job-title-info">
                                    <h3>{item.job.title}</h3>
                                    <p>{item.job.company}</p>
                                </div>

                                {index === 0 && (
                                    <span className="top-match">★ Top Match</span>
                                )}
                            </div>

                            <div className="job-meta">
                                <span>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                        <circle cx="12" cy="10" r="2.5" />
                                    </svg>
                                    {item.job.location}
                                </span>

                                <span>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <rect x="3" y="7" width="18" height="14" rx="2" />
                                        <path d="M8 7V4h8v3M3 12h18" />
                                    </svg>
                                    {item.job.experience}
                                </span>
                            </div>

                            <div className="job-description">
                                <span>JOB DESCRIPTION</span>
                                <p>{item.job.description}</p>
                            </div>

                        </div>

                        <div className="job-match-details">

                            <h4>
                                Matched Skills ({item.matchedSkills.length})
                            </h4>

                            <div className="matched-skills">
                                {item.matchedSkills.map((skill, i) => (
                                    <span key={i}>{skill}</span>
                                ))}
                            </div>

                            <h4 className="breakdown-title">Match Breakdown</h4>

                            <div className="progress-row">
                                <span>Skill Match</span>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${item.skillMatchPercentage}%`
                                        }}
                                    />
                                </div>

                                <strong>{item.skillMatchPercentage}%</strong>
                            </div>

                            <div className="progress-row">
                                <span>Semantic Similarity</span>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill semantic-fill"
                                        style={{
                                            width: `${item.semanticSimilarity}%`
                                        }}
                                    />
                                </div>

                                <strong>{item.semanticSimilarity}%</strong>
                            </div>

                        </div>

                        <div className="job-score">

                            <div
                                className="score-circle"
                                style={{
                                    background: `conic-gradient(#16a34a ${item.matchScore}%, #e5e7eb ${item.matchScore}% 100%)`
                                }}
                            >
                                <div className="score-inner">
                                    <strong>{item.matchScore}%</strong>
                                    <span>Match</span>
                                </div>
                            </div>

                            <span className="match-label">
                                Overall Match
                            </span>

                        </div>

                    </div>
                ))}

            </div>
        </section>
    )
}

export default JobRecommendations
