import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import { usePosts } from '../context/PostsContext'
import { ArrowLeftIcon } from '../components/Icons'

export default function PostDetailPage() {
  const { id } = useParams()
  const { posts, getPostById } = usePosts()
  const post = getPostById(id)

  if (!post) {
    return (
      <div className="public-page">
        <Navbar />
        <div className="site-container detail-not-found">
          <h1>Post not found</h1>
          <Link to="/posts" className="btn-primary">
            Back to Posts
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const related = posts
    .filter((item) => String(item.id) !== String(post.id))
    .slice(0, 2)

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
          <div className="detail-meta">
            <span>By {post.author || 'Admin'}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>

          <img src={post.image} alt={post.title} className="detail-cover" />

          <div className="detail-prose">
            {post.content.split('\n\n').map((block, idx) => (
              <p key={idx}>{block}</p>
            ))}
          </div>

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
