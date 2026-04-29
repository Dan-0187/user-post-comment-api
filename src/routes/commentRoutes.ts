import { Hono } from 'hono'
import {
  createComment,
  getComments,
  getCommentsByPost,
} from '../services/commentService'

const commentRoutes = new Hono()

commentRoutes.post('/', async (c) => {
  const body = await c.req.json()
  return c.json(createComment(body.text, body.postId))
})

commentRoutes.get('/', (c) => {
  return c.json(getComments())
})

commentRoutes.get('/post/:id', (c) => {
  return c.json(getCommentsByPost(Number(c.req.param('id'))))
})

export default commentRoutes