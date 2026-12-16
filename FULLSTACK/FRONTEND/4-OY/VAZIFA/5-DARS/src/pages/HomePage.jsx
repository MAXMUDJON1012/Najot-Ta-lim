import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { usePosts } from '../context/PostsContext'
import { ShieldIcon, SlidersIcon, ZapIcon } from '../components/Icons'

const features = [
  {
    icon: <ZapIcon />,
    title: 'Fast',
    text: 'Lightning-fast performance with instant page transitions and optimized reading experience.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Secure',
    text: 'Your data and drafts stay protected with clean validation and reliable browser storage.',
  },
  {
    icon: <SlidersIcon />,
    title: 'Easy to Manage',
    text: 'Intuitive admin dashboard makes creating, categorizing, and organizing content effortless.',
  },
]

export default function HomePage() {
  const { posts } = usePosts()
  const latestPosts = posts.slice(0, 3)

  return (
    <div className="public-page">
      <Navbar />

      <section className="hero-section">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <h1>
              Create, Read,
              <br />
              <span>Inspire.</span>
            </h1>
            <p>
              Discover stories written by amazing people. Share your knowledge and inspire others
              with your unique perspective.
            </p>
            <div className="hero-ctas">
              <Link to="/posts" className="btn-primary">
                Explore Posts →
              </Link>
              <Link to="/admin/create" className="btn-outline">
                Get Started
              </Link>
            </div>
          </div>

          <div className="hero-illustration-card" aria-hidden="true">
            <div className="hero-mock-badge">Live Publishing</div>
            <div className="hero-mock-title">Let&apos;s write together</div>
            <div className="hero-mock-bars">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="site-container">
          <div className="section-center-head">
            <h2>Why Choose Blogify?</h2>
            <p>Built with modern technologies and best practices to provide the best blogging experience.</p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon-box">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="latest-section">
        <div className="site-container">
          <div className="latest-header">
            <div>
              <h2>Latest Posts</h2>
              <p>Check out our most recent articles</p>
            </div>
            <Link to="/posts" className="btn-outline btn-sm">
              View All →
            </Link>
          </div>

          <div className="posts-grid">
            {latestPosts.map((post) => (
              <article key={post.id} className="post-card">
                <Link to={`/posts/${post.id}`} className="post-card-cover-link">
                  <img src={post.image} alt={post.title} className="post-card-cover" />
                  <span className="post-card-badge">{post.category}</span>
                </Link>
                <div className="post-card-body">
                  <span className="post-card-date">{post.date}</span>
                  <h3>
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/posts/${post.id}`} className="read-more-link">
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
