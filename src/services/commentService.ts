import db from '../lib/db'

export const createComment = (text: string, postId: number) => {
  const stmt = db.prepare(
    'INSERT INTO comments (text, postId) VALUES (?, ?)'
  )
  return stmt.run(text, postId)
}

export const getComments = () => {
  const stmt = db.prepare('SELECT * FROM comments')
  return stmt.all()
}

export const getCommentsByPost = (postId: number) => {
  const stmt = db.prepare('SELECT * FROM comments WHERE postId = ?')
  return stmt.all(postId)
}