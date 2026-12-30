
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>AI Resume Platform</h2>
          <p>
            Smarter resume analysis and intelligent
            job recommendations powered by AI.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AI Resume Platform.
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
