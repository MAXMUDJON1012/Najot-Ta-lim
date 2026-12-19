import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import { estimateReadTime, fetchPostById } from '../api/blogifyApi'
import { ArrowLeftIcon, CalendarIcon, EyeIcon } from '../components/Icons'

function renderContentBlocks(content = '') {
  return content
    .split('\n\n')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((block, idx) => {
      if (block.startsWith('## ')) {
        const lines = block.split('\n')
        const heading = lines[0].replace(/^##\s+/, '').trim()
        const body = lines.slice(1).join('\n').trim()
        return (
          <div key={idx} className="detail-section-block">
            <h2>{heading}</h2>
            {body && <p>{body}</p>}
          </div>
        )
      }

      if (block.startsWith('### ')) {
        const lines = block.split('\n')
        const heading = lines[0].replace(/^###\s+/, '').trim()
        const body = lines.slice(1).join('\n').trim()
        return (
          <div key={idx} className="detail-section-block">
            <h3>{heading}</h3>
            {body && <p>{body}</p>}
          </div>
        )
      }

      return <p key={idx}>{block}</p>
    })
}

export default function PostDetailPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const controller = new AbortController()

    async function loadDetail() {
      setLoading(true)
      setError('')
      setNotFound(false)

      try {
        const data = await fetchPostById(id, controller.signal)
        setPost(data.post)
        setRelated(data.related)
      } catch (err) {
        if (err.name === 'AbortError') return
        if (err.status === 404) {
          setNotFound(true)
          setPost(null)
          setRelated([])
        } else {
          setError(err.message || 'Failed to load article.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadDetail()
    return () => controller.abort()
  }, [id, reloadKey])

  if (loading) {
    return (
      <div className="public-page">
        <Navbar />
        <article className="detail-article">
          <div className="detail-container detail-skeleton" aria-busy="true" aria-label="Loading post">
            <div className="skeleton-line short" />
            <div className="skeleton-line title large" />
            <div className="skeleton-line medium" />
            <div className="skeleton-cover" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line medium" />
          </div>
        </article>
        <Footer />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="public-page">
        <Navbar />
        <div className="site-container detail-not-found">
          <h1>Post not found</h1>
          <p className="detail-not-found-text">
            We couldn&apos;t find a post with ID &ldquo;{id}&rdquo;.
          </p>
          <Link to="/posts" className="btn-primary">
            Back to Posts
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="public-page">
        <Navbar />
        <div className="site-container detail-not-found">
          <div className="api-error-box" role="alert">
            <p>{error || 'Unable to load this article.'}</p>
            <div className="detail-error-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                Retry
              </button>
              <Link to="/posts" className="btn-cancel">
                Back to Posts
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="public-page">
      <Navbar />

      <article className="detail-article">
        <div className="detail-container">
          <Link to="/posts" className="back-link">
            <ArrowLeftIcon />
            <span>Back to Posts</span>
          </Link>

          <span className="category-pill detail-cat">{post.category}</span>
          <h1 className="detail-title">{post.title}</h1>
          {post.excerpt && <p className="detail-lead">{post.excerpt}</p>}

          <div className="detail-meta">
            <span className="detail-meta-item">By {post.author || 'Admin'}</span>
            <span aria-hidden="true">•</span>
            <span className="detail-meta-item">
              <CalendarIcon />
              <span>{post.date}</span>
            </span>
            {typeof post.views === 'number' && (
              <>
                <span aria-hidden="true">•</span>
                <span className="detail-meta-item">
                  <EyeIcon />
                  <span>{post.views} views</span>
                </span>
              </>
            )}
            <span aria-hidden="true">•</span>
            <span className="detail-meta-item">{estimateReadTime(post.content)}</span>
          </div>

          <img src={post.image} alt={post.title} className="detail-cover" />

          <div className="detail-prose">{renderContentBlocks(post.content)}</div>

          {related.length > 0 && (
            <section className="related-section">
              <h2>Related Posts</h2>
              <div className="related-grid">
                {related.map((item) => (
                  <PostCard key={item.id} post={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <Footer />
    </div>
  )
}
