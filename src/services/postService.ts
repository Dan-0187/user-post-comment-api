import db from '../lib/db'

export const createPost = (title: string, content: string, userId: number) => {
  const stmt = db.prepare(
    'INSERT INTO posts (title, content, userId) VALUES (?, ?, ?)'
  )
  return stmt.run(title, content, userId)
}

export const getPosts = () => {
  const stmt = db.prepare('SELECT * FROM posts')
  return stmt.all()
}

export const getPostsByUser = (userId: number) => {
  const stmt = db.prepare('SELECT * FROM posts WHERE userId = ?')
  return stmt.all(userId)
}