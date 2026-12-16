import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../data/initialPosts'
import { usePosts } from '../context/PostsContext'
import { ChevronDownIcon, UploadIcon } from '../components/Icons'

export default function CreatePostPage() {
  const navigate = useNavigate()
  const { addPost } = usePosts()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  function handleFile(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please select a PNG, JPG or WEBP image file.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setImagePreview(String(reader.result || ''))
      setError('')
    }
    reader.readAsDataURL(file)
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    handleFile(file)
  }

  function handleDragOver(e) {
    e.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave(e) {
    e.preventDefault()
    setIsDragging(false)
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a post title.')
      return
    }
    if (!content.trim()) {
      setError('Please write your post content.')
      return
    }
    if (!category) {
      setError('Please select a category.')
      return
    }

    const created = addPost({
      title,
      content,
      category,
      image: imagePreview,
    })

    navigate('/admin', {
      state: { createdTitle: created.title, createdId: created.id },
    })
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
        {/* Left Column: Title + Content Card */}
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

          <div className="field-group field-group-grow">
            <label htmlFor="post-content" className="field-label">
              Content
            </label>
            <textarea
              id="post-content"
              className="textarea-input"
              placeholder="Write your post content here..."
              value={content}
              onChange={(e) => {
                setContent(e.target.value)
                if (error) setError('')
              }}
            />
          </div>
        </section>

        {/* Right Column: Settings + Featured Image + Actions */}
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
                  onChange={(e) => {
                    setCategory(e.target.value)
                    if (error) setError('')
                  }}
                >
                  <option value="">Select category</option>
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
          </section>

          <section className="create-card">
            <h3 className="card-heading">Featured Image</h3>
            {imagePreview ? (
              <div className="upload-preview-box">
                <img
                  src={imagePreview}
                  alt="Selected featured preview"
                  className="upload-preview-img"
                />
                <button
                  type="button"
                  className="upload-remove-btn"
                  onClick={() => setImagePreview('')}
                >
                  Remove
                </button>
              </div>
            ) : (
              <label
                htmlFor="featured-image-input"
                className={`upload-dropzone${isDragging ? ' dragging' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <span className="upload-icon-wrap">
                  <UploadIcon />
                </span>
                <span className="upload-prompt">
                  Click to upload or drag and drop
                </span>
                <span className="upload-subtext">PNG, JPG or WEBP</span>
                <input
                  id="featured-image-input"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only-input"
                  onChange={handleFileChange}
                />
              </label>
            )}
          </section>

          <div className="create-actions-row">
            <button type="submit" className="btn-publish">
              Publish Post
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
