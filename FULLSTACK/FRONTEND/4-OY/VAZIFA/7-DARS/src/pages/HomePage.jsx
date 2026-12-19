import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import { fetchPosts } from '../api/blogifyApi'
import { SettingsIcon, ShieldIcon, ZapIcon } from '../components/Icons'
import heroIllustration from '../assets/hero-illustration.png'

const features = [
  {
    icon: <ZapIcon />,
    title: 'Fast',
    text: 'Lightning-fast performance with modern web technologies for the best reading experience.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Secure',
    text: 'Your data is protected with industry-standard security practices and encryption.',
  },
  {
    icon: <SettingsIcon />,
    title: 'Easy to Manage',
    text: 'Intuitive admin dashboard makes content management effortless and enjoyable.',
  },
]

function PostSkeletonCard() {
  return (
    <div className="post-card skeleton-card" aria-hidden="true">
      <div className="skeleton-img" />
      <div className="post-card-body">
        <div className="skeleton-line short" />
        <div className="skeleton-line title" />
        <div className="skeleton-line" />
        <div className="skeleton-line medium" />
      </div>
    </div>
  )
}

export default function HomePage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadLatest() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchPosts({ limit: 3 }, controller.signal)
        setPosts(data.posts)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'Failed to load latest posts.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadLatest()
    return () => controller.abort()
  }, [reloadKey])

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
              <Link to="/posts" className="btn-hero-gradient">
                <span>Explore Posts</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/login" className="btn-hero-outline">
                Get Started
              </Link>
            </div>
          </div>

          <div className="hero-image-card">
            <img src={heroIllustration} alt="Blogify collaboration illustration" />
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="site-container">
          <div className="section-center-head">
            <h2>Why Choose Blogify?</h2>
            <p>
              Built with modern technologies and best practices to provide the best blogging
              experience.
            </p>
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
            <Link to="/posts" className="btn-view-all">
              <span>View All</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {loading ? (
            <div className="posts-grid" aria-busy="true" aria-label="Loading latest posts">
              <PostSkeletonCard />
              <PostSkeletonCard />
              <PostSkeletonCard />
            </div>
          ) : error ? (
            <div className="api-error-box" role="alert">
              <p>{error}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
