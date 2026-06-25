const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body
    const contact = new Contact({ name, email, message })
    await contact.save()
    res.status(201).json({ message: 'Saved Successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
