import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { usePosts } from '../context/PostsContext'
import { CATEGORIES } from '../data/initialPosts'
import { PlusIcon, SearchIcon } from '../components/Icons'

export default function PostsPage() {
  const { posts } = usePosts()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = posts.filter((post) => {
    const matchesCat =
      selectedCategory === 'All' || post.category === selectedCategory
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q)
    return matchesCat && matchesSearch
  })

  return (
    <div className="public-page">
      <Navbar />

      <section className="posts-banner">
        <div className="site-container posts-banner-inner">
          <h1>All Blog Posts</h1>
          <p>Explore articles on technology, design, and productivity</p>

          <div className="posts-search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="posts-archive-section">
        <div className="site-container">
          <div className="posts-toolbar">
            <div className="category-pills-row">
              {['All', ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill${selectedCategory === cat ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Link to="/admin/create" className="btn-primary btn-sm">
              <PlusIcon />
              <span>New Post</span>
            </Link>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="empty-archive">
              <p>No posts matched your filter.</p>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map((post) => (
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
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
