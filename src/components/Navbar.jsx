/**
 * Navbar with logo and project title
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a href="#main-content" className="navbar__brand" aria-label="Secure Password Generator home">
          <span className="navbar__logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2C9.24 2 7 4.24 7 7v3H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-1V7c0-2.76-2.24-5-5-5z"
                fill="currentColor"
                opacity="0.9"
              />
              <circle cx="12" cy="14" r="1.5" fill="#0a1628" />
              <rect x="11" y="15" width="2" height="3" rx="1" fill="#0a1628" />
            </svg>
          </span>
          <span className="navbar__title">Secure Password Generator</span>
        </a>
      </div>
    </header>
  );
}

export default Navbar;
