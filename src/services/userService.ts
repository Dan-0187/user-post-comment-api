import db from '../lib/db'

export const createUser = (name: string) => {
  const stmt = db.prepare('INSERT INTO users (name) VALUES (?)')
  return stmt.run(name)
}

export const getUsers = () => {
  const stmt = db.prepare('SELECT * FROM users')
  return stmt.all()
}