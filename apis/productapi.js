import express from 'express'

export const productApp = express.Router()

let products = []

// GET all products
productApp.get('/products', (req, res) => {
  res.status(200).json({
    message: 'All products',
    payload: products
  })
})

// GET product by ID
productApp.get('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find(p => p.productId === id)

  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  res.status(200).json({
    message: 'Product found',
    payload: product
  })
})

// GET products by brand
productApp.get('/products/brand/:brand', (req, res) => {
  const brand = req.params.brand
  const filtered = products.filter(p => p.brand === brand)

  res.status(200).json({
    message: 'Products by brand',
    payload: filtered
  })
})

// CREATE product
productApp.post('/products', (req, res) => {
  products.push(req.body)
  res.status(201).json({ message: 'Product created' })
})

// UPDATE product
productApp.put('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = products.findIndex(p => p.productId === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' })
  }

  products[index] = req.body
  res.status(200).json({ message: 'Product updated' })
})

// DELETE product
productApp.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = products.findIndex(p => p.productId === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' })
  }

  products.splice(index, 1)
  res.status(200).json({ message: 'Product deleted' })
})