import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import { fetchCategories, fetchPosts } from '../api/blogifyApi'
import { SearchIcon } from '../components/Icons'

const DEFAULT_CATEGORIES = [
  { name: 'Technology', count: null },
  { name: 'Productivity', count: null },
  { name: 'Design', count: null },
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

export default function PostsPage() {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalPosts, setTotalPosts] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetchCategories(controller.signal)
      .then((list) => {
        if (list.length > 0) {
          setCategories(list)
        }
      })
      .catch(() => {
        // Keep default category tabs cleanly if categories request fails
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchPosts(
          {
            search: debouncedSearch,
            category: selectedCategory,
            page,
            limit: 9,
          },
          controller.signal
        )
        setPosts(data.posts)
        setTotalPages(Math.max(1, data.pages))
        setTotalPosts(data.total)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'Failed to load posts.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPosts()
    return () => controller.abort()
  }, [debouncedSearch, selectedCategory, page, reloadKey])

  function handleCategoryChange(cat) {
    setSelectedCategory(cat)
    setPage(1)
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const allTabCount = categories.reduce(
    (sum, item) => (typeof item.count === 'number' ? sum + item.count : sum),
    0
  )
  const hasCounts = categories.every((item) => typeof item.count === 'number')

  const tabItems = [
    { name: 'All', count: hasCounts ? allTabCount : null },
    ...categories,
  ]

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1)

  return (
    <div className="public-page">
      <Navbar />

      <section className="posts-banner">
        <div className="site-container posts-banner-inner">
          <h1>Explore Our Posts</h1>
          <p>Discover amazing content from talented writers across various topics</p>

          <div className="posts-search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="posts-archive-section">
        <div className="site-container">
          <div className="category-tablist-wrap">
            <div className="category-tablist" role="tablist" aria-label="Filter posts by category">
              {tabItems.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.name}
                  className={`tab-pill${selectedCategory === cat.name ? ' active' : ''}`}
                  onClick={() => handleCategoryChange(cat.name)}
                >
                  {cat.name}
                  {typeof cat.count === 'number' ? ` (${cat.count})` : ''}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="posts-grid" aria-busy="true" aria-label="Loading posts">
              {Array.from({ length: 6 }, (_, i) => (
                <PostSkeletonCard key={i} />
              ))}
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
          ) : posts.length === 0 ? (
            <div className="empty-archive">
              <p>No posts found matching your criteria.</p>
            </div>
          ) : (
            <>
              <div className="posts-results-meta">
                Showing {posts.length} of {totalPosts} posts
              </div>

              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="pagination-bar" aria-label="Posts pagination">
                  <button
                    type="button"
                    className="pagination-btn"
                    disabled={page === 1}
                    onClick={() => handlePageChange(page - 1)}
                  >
                    Previous
                  </button>

                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`pagination-btn${num === page ? ' active' : ''}`}
                      aria-current={num === page ? 'page' : undefined}
                      onClick={() => handlePageChange(num)}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="pagination-btn"
                    disabled={page === totalPages}
                    onClick={() => handlePageChange(page + 1)}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
