const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const contactRoutes = require('./routes/contactRoutes')
const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

if (!MONGO_URI) {
  console.error('Missing MONGO_URI environment variable. Create a .env file in server/ with MONGO_URI.')
  process.exit(1)
}

app.use(cors())
app.use(express.json())
app.use('/api/contact', contactRoutes)

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
