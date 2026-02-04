import express from 'express'
import { userApp } from './APIs/UserAPI.js'
import { productApp } from './APIs/productAPI.js'

const app = express()

// Middleware
app.use(express.json())

// Routers
app.use('/user-api', userApp)
app.use('/product-api', productApp)

// Start server
app.listen(3000, () => {
  console.log('Server running on port 3000')
})