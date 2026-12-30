import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>AI Resume Platform</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#how-it-works">How It Works</a>
      </div>
    </nav>
  )
}

export default Navbar