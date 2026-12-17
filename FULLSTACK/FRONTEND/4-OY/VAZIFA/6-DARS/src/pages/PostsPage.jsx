import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import { usePosts } from '../context/PostsContext'
import { PUBLIC_CATEGORIES } from '../data/initialPosts'
import { SearchIcon } from '../components/Icons'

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
              {PUBLIC_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`tab-pill${selectedCategory === cat ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="empty-archive">
              <p>No posts found matching your criteria.</p>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map((post) => (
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
