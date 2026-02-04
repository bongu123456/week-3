import express from 'express'

export const userApp = express.Router()

let users = []

// GET all users
userApp.get('/users', (req, res) => {
  res.status(200).json({
    message: 'All users',
    payload: users
  })
})

// GET user by ID
userApp.get('/users/:id', (req, res) => {
  const id = Number(req.params.id)
  const user = users.find(u => u.id === id)

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  res.status(200).json({
    message: 'User found',
    payload: user
  })
})

// CREATE user
userApp.post('/users', (req, res) => {
  users.push(req.body)
  res.status(201).json({ message: 'User created' })
})

// UPDATE user
userApp.put('/users/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = users.findIndex(u => u.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'User not found' })
  }

  users[index] = req.body
  res.status(200).json({ message: 'User updated' })
})

// DELETE user
userApp.delete('/users/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = users.findIndex(u => u.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'User not found' })
  }

  users.splice(index, 1)
  res.status(200).json({ message: 'User deleted' })
})