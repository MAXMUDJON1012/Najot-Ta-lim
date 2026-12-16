import { Link } from 'react-router-dom'
import { BrandLogo, GithubIcon, LinkedinIcon, TwitterIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-link">
              <BrandLogo />
            </Link>
            <p className="footer-desc">
              Create, read, and inspire with modern publishing tools built for creators and teams.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/posts">Posts</Link></li>
              <li><Link to="/admin/create">Create Post</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <div className="footer-socials">
              <a href="#twitter" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
                <TwitterIcon />
              </a>
              <a href="#github" aria-label="GitHub" onClick={(e) => e.preventDefault()}>
                <GithubIcon />
              </a>
              <a href="#linkedin" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 Blogify. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
