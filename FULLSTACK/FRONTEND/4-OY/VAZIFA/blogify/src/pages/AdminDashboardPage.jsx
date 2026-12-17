import { Link, useLocation } from 'react-router-dom'
import { usePosts } from '../context/PostsContext'
import { EyeIcon, PlusIcon, PostsIcon, TrashIcon, ZapIcon } from '../components/Icons'

export default function AdminDashboardPage() {
  const { posts, deletePost } = usePosts()
  const location = useLocation()
  const createdTitle = location.state?.createdTitle

  const uniqueCategories = new Set(posts.map((p) => p.category)).size

  const stats = [
    {
      label: 'Total Posts',
      value: posts.length,
      delta: '+12%',
      icon: <PostsIcon />,
    },
    {
      label: 'Categories',
      value: uniqueCategories,
      delta: '+2',
      icon: <PlusIcon />,
    },
    {
      label: 'Total Views',
      value: '12.5K',
      delta: '+23%',
      icon: <ZapIcon />,
    },
    {
      label: 'Active Users',
      value: '1.2K',
      delta: '+8%',
      icon: <EyeIcon />,
    },
  ]

  return (
    <div className="admin-dashboard-container">
      <header className="dashboard-header-row">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here&apos;s an overview of your blog.</p>
        </div>
        <Link to="/admin/create" className="btn-primary">
          <PlusIcon />
          <span>Create Post</span>
        </Link>
      </header>

      {createdTitle && (
        <div className="form-alert-success" role="status">
          Post &ldquo;{createdTitle}&rdquo; published and saved!
        </div>
      )}

      <section className="kpi-grid">
        {stats.map((item) => (
          <div key={item.label} className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-icon">{item.icon}</span>
              <span className="kpi-delta">{item.delta}</span>
            </div>
            <div className="kpi-value">{item.value}</div>
            <div className="kpi-label">{item.label}</div>
          </div>
        ))}
      </section>

      <section className="recent-posts-card">
        <div className="recent-posts-head">
          <h2>Recent Posts</h2>
          <p>Manage and monitor your latest content</p>
        </div>

        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td className="post-title-cell">
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                  </td>
                  <td>
                    <span className="category-pill">{post.category}</span>
                  </td>
                  <td className="muted-cell">{post.date}</td>
                  <td>
                    <span
                      className={`status-pill ${
                        post.status === 'Published' ? 'published' : 'draft'
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <Link
                      to={`/posts/${post.id}`}
                      className="icon-action-btn"
                      title="View Post"
                    >
                      <EyeIcon />
                    </Link>
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      title="Delete Post"
                      onClick={() => deletePost(post.id)}
                    >
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty-table-cell">
                    No posts yet. Click &ldquo;Create Post&rdquo; to publish one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
