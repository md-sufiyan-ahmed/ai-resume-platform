import { useState } from 'react'
import { uploadResume } from '../services/resumeService'
import { getRecommendations } from '../services/matchingService'
import ResumeResult from '../components/ResumeResult'
import JobRecommendations from '../components/JobRecommendations'
import './Home.css'

function Home() {
    const [selectedFile, setSelectedFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState('')
    const [recommendations, setRecommendations] = useState(null)
    const [matchingLoading, setMatchingLoading] = useState(false)

    function handleFileChange(event) {
        setSelectedFile(event.target.files[0])
        setResult(null)
        setError('')
    }

    async function handleUpload() {
        if (!selectedFile) {
            setError('Please select a resume first.')
            return
        }

        try {
            setLoading(true)
            setError('')
            setResult(null)

            const data = await uploadResume(selectedFile)
            setResult(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }
    async function handleGetRecommendations() {
        if (!result?.resumeId) {
            setError('Resume ID not found.')
            return
        }

        try {
            setMatchingLoading(true)
            setError('')

            const data = await getRecommendations(result.resumeId)
            setRecommendations(data.recommendations)
        } catch (err) {
            setError(err.message)
        } finally {
            setMatchingLoading(false)
        }
    }

    return (
        <main className="home" id="home">
            <div className="hero-section">
                <h1>
  Find Your <span>Dream Job</span>
</h1>

                <p>
                    Upload your resume and discover job opportunities
                    that match your skills and experience.
                </p>

                <div className="upload-card">
                    <h2>Upload Your Resume</h2>

                    <label htmlFor="resume-upload" className="upload-button">
                        Choose Resume
                    </label>

                    <input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                        hidden
                    />

                    {selectedFile && (
                        <p className="selected-file">
                            Selected file: {selectedFile.name}
                        </p>
                    )}

                    <button
                        className="primary-button"
                        onClick={handleUpload}
                        disabled={loading || !selectedFile}
                    >
                        {loading ? 'Analyzing Your Resume...' : 'Upload and Analyze'}
                    </button>
                </div>
            </div>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {result && result.resume && (
                <>
                    <ResumeResult resume={result.resume} />

                    <button
                        className="recommendation-button"
                        onClick={handleGetRecommendations}
                        disabled={matchingLoading}
                    >
                        {matchingLoading
                            ? 'Finding Best Matches...'
                            : 'Get Job Recommendations'}
                    </button>

                    {recommendations !== null && (
                        <JobRecommendations
                            recommendations={recommendations}
                        />
                    )}
                </>
            )}

            <section id="about" className="about-section">
                <div className="about-content">
                    <span className="about-label">ABOUT OUR PLATFORM</span>

                    <h2>
                        Smarter Resume Analysis.
                        <span> Better Career Opportunities.</span>
                    </h2>

                    <p>
                        Our AI-powered platform transforms your resume into
                        meaningful career insights. Using intelligent resume
                        parsing and hybrid job matching, we connect your skills
                        and experience with relevant job opportunities.
                    </p>

                    <div className="about-features">
                        <div>
                            <span>✓</span>
                            AI-Powered Resume Parsing
                        </div>

                        <div>
                            <span>✓</span>
                            Semantic Job Matching
                        </div>

                        <div>
                            <span>✓</span>
                            Skill-Based Recommendations
                        </div>
                    </div>
                </div>
            </section>


            {/* How It Works Section */}
            <section id="how-it-works" className="how-it-works">
                <h2>How It Works</h2>

                <p className="section-subtitle">
                    Get matched with relevant opportunities in three simple steps.
                </p>

                <div className="steps-container">

                    <div className="step-card">
                        <div className="step-icon">📄</div>
                        <span>STEP 01</span>
                        <h3>Upload Your Resume</h3>
                        <p>
                            Upload your resume in PDF or DOCX format
                            and let our platform process it.
                        </p>
                    </div>

                    <div className="step-card">
                        <div className="step-icon">🤖</div>
                        <span>STEP 02</span>
                        <h3>AI Resume Analysis</h3>
                        <p>
                            Our AI extracts your skills, education,
                            projects and work experience.
                        </p>
                    </div>

                    <div className="step-card">
                        <div className="step-icon">🎯</div>
                        <span>STEP 03</span>
                        <h3>Find Matching Jobs</h3>
                        <p>
                            Our hybrid matching engine ranks jobs
                            according to your profile.
                        </p>
                    </div>

                </div>
            </section>
        </main>
    )
}

export default Home