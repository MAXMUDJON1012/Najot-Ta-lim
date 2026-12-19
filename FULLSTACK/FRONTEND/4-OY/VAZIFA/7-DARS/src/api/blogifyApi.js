export const BASE_URL = 'https://blogify-oquvchi.vercel.app'

export function formatPostDate(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return String(isoString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
}

function normalizePost(post) {
  if (!post) return null
  return {
    ...post,
    date: formatPostDate(post.createdAt || post.updatedAt),
  }
}

export function estimateReadTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  if (words === 0) return '1 min read'
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

export async function fetchPosts(
  { search = '', category = 'All', page = 1, limit = 9 } = {},
  signal
) {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))

  const cleanSearch = search.trim()
  if (cleanSearch) {
    params.set('search', cleanSearch)
  }

  if (category && category !== 'All' && category !== 'all') {
    params.set('category', category)
  }

  const res = await fetch(`${BASE_URL}/api/posts?${params.toString()}`, {
    signal,
  })

  if (!res.ok) {
    throw new Error(`Failed to load posts (HTTP ${res.status})`)
  }

  const data = await res.json()
  return {
    ...data,
    posts: Array.isArray(data.posts) ? data.posts.map(normalizePost) : [],
    total: Number(data.total ?? 0),
    page: Number(data.page ?? page),
    pages: Number(data.pages ?? 1),
  }
}

export async function fetchPostById(id, signal) {
  const res = await fetch(`${BASE_URL}/api/posts/${encodeURIComponent(id)}`, {
    signal,
  })

  if (res.status === 404) {
    const err = new Error('Post not found')
    err.status = 404
    throw err
  }

  if (!res.ok) {
    throw new Error(`Failed to load post (HTTP ${res.status})`)
  }

  const data = await res.json()
  return {
    post: normalizePost(data.post),
    related: Array.isArray(data.related) ? data.related.map(normalizePost) : [],
  }
}

export async function fetchCategories(signal) {
  const res = await fetch(`${BASE_URL}/api/categories`, { signal })
  if (!res.ok) {
    throw new Error(`Failed to load categories (HTTP ${res.status})`)
  }
  const data = await res.json()
  return Array.isArray(data) ? data : []
}

export async function loginAdmin({ login, password }) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password }),
  })

  let data = {}
  try {
    data = await res.json()
  } catch {
    data = {}
  }

  if (!res.ok) {
    throw new Error(data.message || data.error || 'Invalid login or password')
  }

  return data
}

export async function fetchAdminStats(token, signal) {
  const res = await fetch(`${BASE_URL}/api/stats`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  })

  if (!res.ok) {
    const err = new Error(`Failed to load stats (HTTP ${res.status})`)
    err.status = res.status
    throw err
  }

  const data = await res.json()
  return {
    ...data,
    recentPosts: Array.isArray(data.recentPosts)
      ? data.recentPosts.map(normalizePost)
      : [],
  }
}

export async function createPostApi(payload, token) {
  const res = await fetch(`${BASE_URL}/api/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  })

  let data = {}
  try {
    data = await res.json()
  } catch {
    data = {}
  }

  if (!res.ok) {
    const err = new Error(
      data.message || data.error || `Failed to create post (HTTP ${res.status})`
    )
    err.status = res.status
    throw err
  }

  return normalizePost(data)
}

export async function deletePostApi(id, token) {
  const res = await fetch(`${BASE_URL}/api/posts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!res.ok) {
    const err = new Error(`Failed to delete post (HTTP ${res.status})`)
    err.status = res.status
    throw err
  }

  return true
}
