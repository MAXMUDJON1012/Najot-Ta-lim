import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { deletePostApi, fetchAdminStats } from '../api/blogifyApi'
import { EyeIcon, PlusIcon, PostsIcon, TrashIcon, ZapIcon } from '../components/Icons'

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const createdTitle = location.state?.createdTitle
  const token = localStorage.getItem('token')

  const [statsData, setStatsData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadStats() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchAdminStats(token, controller.signal)
        setStatsData(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        if (err.status === 401 || err.status === 403) {
          localStorage.removeItem('token')
          navigate('/login', { replace: true })
          return
        }
        setError(err.message || 'Failed to load dashboard stats.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadStats()
    return () => controller.abort()
  }, [token, navigate, reloadKey])

  async function handleDelete(postId) {
    setDeletingId(postId)
    setError('')
    try {
      await deletePostApi(postId, token)
      setReloadKey((k) => k + 1)
    } catch (err) {
      setError(err.message || 'Failed to delete post.')
    } finally {
      setDeletingId(null)
    }
  }

  const recentPosts = statsData?.recentPosts || []

  const kpiCards = [
    {
      label: 'Total Posts',
      value: statsData?.totalPosts ?? 0,
      icon: <PostsIcon />,
    },
    {
      label: 'Published',
      value: statsData?.published ?? 0,
      icon: <PlusIcon />,
    },
    {
      label: 'Drafts',
      value: statsData?.drafts ?? 0,
      icon: <EyeIcon />,
    },
    {
      label: 'Total Views',
      value: statsData?.totalViews ?? 0,
      icon: <ZapIcon />,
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
          Post &ldquo;{createdTitle}&rdquo; published!
        </div>
      )}

      {error && (
        <div className="form-alert-error" role="alert">
          {error}
        </div>
      )}

      <section className="kpi-grid">
        {kpiCards.map((item) => (
          <div key={item.label} className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-icon">{item.icon}</span>
            </div>
            <div className="kpi-value">{loading ? '—' : item.value}</div>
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
                <th>Views</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="empty-table-cell">
                    Loading recent posts...
                  </td>
                </tr>
              ) : (
                recentPosts.map((post) => (
                  <tr key={post.id}>
                    <td className="post-title-cell">
                      <Link to={`/posts/${post.id}`}>{post.title}</Link>
                    </td>
                    <td>
                      <span className="category-pill">{post.category}</span>
                    </td>
                    <td className="muted-cell">{post.date}</td>
                    <td className="muted-cell">{post.views ?? 0}</td>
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
                        disabled={deletingId === post.id}
                        onClick={() => handleDelete(post.id)}
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))
              )}
              {!loading && recentPosts.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty-table-cell">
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
