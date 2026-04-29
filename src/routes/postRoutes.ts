import { Hono } from 'hono'
import { createPost, getPosts, getPostsByUser } from '../services/postService'

const postRoutes = new Hono()

postRoutes.post('/', async (c) => {
  const body = await c.req.json()
  return c.json(createPost(body.title, body.content, body.userId))
})

postRoutes.get('/', (c) => {
  return c.json(getPosts())
})

postRoutes.get('/user/:id', (c) => {
  return c.json(getPostsByUser(Number(c.req.param('id'))))
})

export default postRoutes