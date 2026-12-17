import { createContext, useContext, useEffect, useState } from 'react'
import { getCategoryCover, initialPosts } from '../data/initialPosts'

const STORAGE_KEY = 'blogify_posts_v2'
const PostsContext = createContext(null)

function loadStoredPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialPosts
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialPosts
  } catch {
    return initialPosts
  }
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(loadStoredPosts)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [posts])

  function addPost({ title, content, category, image }) {
    const cleanTitle = title.trim()
    const cleanContent = content.trim()
    const cleanCategory = category || 'Technology'

    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })

    const singleLine = cleanContent.replace(/\s+/g, ' ')
    const excerpt =
      singleLine.length > 130 ? `${singleLine.slice(0, 127)}...` : singleLine

    const newPost = {
      id: Date.now(),
      title: cleanTitle,
      category: cleanCategory,
      author: 'Admin',
      date: formattedDate,
      status: 'Published',
      image: image || getCategoryCover(cleanCategory),
      excerpt,
      content: cleanContent,
    }

    setPosts((prev) => [newPost, ...prev])
    return newPost
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((post) => String(post.id) !== String(id)))
  }

  function getPostById(id) {
    return posts.find((post) => String(post.id) === String(id))
  }

  return (
    <PostsContext.Provider value={{ posts, addPost, deletePost, getPostById }}>
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(PostsContext)
  if (!ctx) {
    throw new Error('usePosts must be used within PostsProvider')
  }
  return ctx
}
