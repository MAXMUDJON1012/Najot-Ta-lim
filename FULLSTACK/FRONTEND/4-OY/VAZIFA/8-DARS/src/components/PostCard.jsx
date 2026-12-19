import { Link } from 'react-router-dom'
import { CalendarIcon, EyeIcon } from './Icons'

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-card-cover-link">
        <img src={post.image} alt={post.title} className="post-card-cover" />
        <span className="post-card-badge">{post.category}</span>
      </Link>

      <div className="post-card-body">
        <div className="post-card-meta">
          <div className="post-card-date">
            <CalendarIcon />
            <span>{post.date}</span>
          </div>
          {typeof post.views === 'number' && (
            <div className="post-card-views" title="Views">
              <EyeIcon />
              <span>{post.views}</span>
            </div>
          )}
        </div>

        <h3>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>

        <p>{post.excerpt}</p>

        <Link to={`/posts/${post.id}`} className="read-more-link">
          Read more →
        </Link>
      </div>
    </article>
  )
}
