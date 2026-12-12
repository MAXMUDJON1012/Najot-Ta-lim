function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container container">
        {/* Yuqori qator: chap havolalar, markazda logo, o'ng havolalar */}
        <div className="footer-top">
          <nav className="footer-nav footer-nav-left" aria-label="Categories">
            <a href="#living-room" className="footer-link">
              Living Room
            </a>
            <a href="#bedroom" className="footer-link">
              Bedroom
            </a>
            <a href="#kitchen-dining" className="footer-link">
              Kitchen &amp; Dining
            </a>
          </nav>

          <a href="#home" className="footer-logo" aria-label="Maynooth Home">
            <img src="./public/site-logo.svg" alt="" />
          </a>

          <nav className="footer-nav footer-nav-right" aria-label="Company">
            <a href="#about" className="footer-link">
              About
            </a>
            <a href="#blog" className="footer-link">
              Blog
            </a>
            <a href="#support" className="footer-link">
              Support
            </a>
          </nav>
        </div>

        {/* Ajratuvchi chiziq */}
        <div className="footer-divider" />

        {/* Ijtimoiy tarmoq ikonkalar */}
        <div className="footer-socials">
          <a
            href="#google-plus"
            className="social-circle"
            aria-label="Google Plus"
          >
            <svg
              className="social-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7.6 10.6v2.7h4.4c-.2 1.2-1.4 3.4-4.4 3.4-2.6 0-4.8-2.2-4.8-4.9s2.2-4.9 4.8-4.9c1.5 0 2.5.6 3.1 1.2l2.1-2C11.4 4.8 9.7 4 7.6 4 3.4 4 0 7.4 0 11.8s3.4 7.8 7.6 7.8c4.4 0 7.3-3.1 7.3-7.4 0-.5-.1-.9-.1-1.6H7.6zm13.4.3V8.5h-1.8v2.4h-2.4v1.8h2.4v2.4H21v-2.4h2.4v-1.8H21z" />
            </svg>
          </a>

          <a href="#instagram" className="social-circle" aria-label="Instagram">
            <svg
              className="social-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>

          <a href="#twitter" className="social-circle" aria-label="Twitter">
            <svg
              className="social-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
            </svg>
          </a>

          <a href="#facebook" className="social-circle" aria-label="Facebook">
            <svg
              className="social-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>

        {/* Pastki mualliflik huquqi qismi */}
        <div className="footer-bottom">
          <span className="footer-copyright">&copy; 2010 - 2020</span>
          <div className="footer-legal">
            <a href="#privacy">Privacy</a>
            <span>&mdash;</span>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
