function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-name">
        Kato Yuji
      </a>

      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
      </nav>

      <div className="navbar-actions">
        <a href="mailto:kyuji1901@gmail.com" className="talk-button">
          Let&apos;s talk
        </a>

        <a
          href="/Kato-Yuji-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-button"
        >
          View Resume <span>↗</span>
        </a>
      </div>
    </header>
  );
}

export default Navbar;