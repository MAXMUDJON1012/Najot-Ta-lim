import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPostApi } from '../api/blogifyApi'
import { ChevronDownIcon } from '../components/Icons'

const CATEGORIES = ['Technology', 'Productivity', 'Design']

export default function CreatePostPage() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Technology')
  const [imageUrl, setImageUrl] = useState('')
  const [status, setStatus] = useState('Published')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a post title.')
      return
    }
    if (!content.trim()) {
      setError('Please write your post content.')
      return
    }

    const cleanContent = content.trim()
    const cleanExcerpt =
      excerpt.trim() ||
      (cleanContent.length > 130
        ? `${cleanContent.slice(0, 127)}...`
        : cleanContent)

    const fallbackImage = `https://picsum.photos/seed/blogify-${Date.now()}/1200/700`

    setSubmitting(true)
    setError('')

    try {
      const created = await createPostApi(
        {
          title: title.trim(),
          excerpt: cleanExcerpt,
          content: cleanContent,
          category,
          image: imageUrl.trim() || fallbackImage,
          status,
        },
        token
      )

      navigate('/admin', {
        state: { createdTitle: created.title, createdId: created.id },
      })
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        localStorage.removeItem('token')
        navigate('/login', { replace: true })
        return
      }
      setError(err.message || 'Failed to publish post.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="create-page-container">
      <header className="create-page-header">
        <h1>Create New Post</h1>
        <p>Fill in the details to create a new blog post</p>
      </header>

      {error && (
        <div className="form-alert-error" role="alert">
          {error}
        </div>
      )}

      <form className="create-form-grid" onSubmit={handleSubmit}>
        <section className="create-card create-card-main">
          <div className="field-group">
            <label htmlFor="post-title" className="field-label">
              Post Title
            </label>
            <input
              id="post-title"
              type="text"
              className="text-input"
              placeholder="Enter post title..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (error) setError('')
              }}
            />
          </div>

          <div className="field-group">
            <label htmlFor="post-excerpt" className="field-label">
              Short Excerpt (optional)
            </label>
            <input
              id="post-excerpt"
              type="text"
              className="text-input"
              placeholder="Brief summary of the post..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </div>

          <div className="field-group field-group-grow">
            <label htmlFor="post-content" className="field-label">
              Content
            </label>
            <textarea
              id="post-content"
              className="textarea-input"
              placeholder="Write your post content here... (Use ## for section headings)"
              value={content}
              onChange={(e) => {
                setContent(e.target.value)
                if (error) setError('')
              }}
            />
          </div>
        </section>

        <aside className="create-side-column">
          <section className="create-card">
            <h3 className="card-heading">Post Settings</h3>
            <div className="field-group settings-field">
              <label htmlFor="post-category" className="field-label">
                Category
              </label>
              <div className="select-wrapper">
                <select
                  id="post-category"
                  className="select-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <span className="select-chevron">
                  <ChevronDownIcon />
                </span>
              </div>
            </div>

            <div className="field-group settings-field">
              <label htmlFor="post-status" className="field-label">
                Status
              </label>
              <div className="select-wrapper">
                <select
                  id="post-status"
                  className="select-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
                <span className="select-chevron">
                  <ChevronDownIcon />
                </span>
              </div>
            </div>
          </section>

          <section className="create-card">
            <h3 className="card-heading">Featured Image</h3>
            <div className="field-group">
              <label htmlFor="post-image-url" className="field-label">
                Image URL (optional)
              </label>
              <input
                id="post-image-url"
                type="url"
                className="text-input"
                placeholder="https://picsum.photos/1200/700"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            {imageUrl.trim() && (
              <div className="upload-preview-box">
                <img
                  src={imageUrl.trim()}
                  alt="Preview"
                  className="upload-preview-img"
                />
              </div>
            )}
          </section>

          <div className="create-actions-row">
            <button
              type="submit"
              className="btn-publish"
              disabled={submitting}
            >
              {submitting ? 'Publishing...' : 'Publish Post'}
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate('/admin')}
            >
              Cancel
            </button>
          </div>
        </aside>
      </form>
    </div>
  )
}
