import { Hono } from 'hono'
import { createUser, getUsers } from '../services/userService'

const userRoutes = new Hono()

userRoutes.post('/', async (c) => {
  const body = await c.req.json()
  return c.json(createUser(body.name))
})

userRoutes.get('/', (c) => {
  return c.json(getUsers())
})

export default userRoutes