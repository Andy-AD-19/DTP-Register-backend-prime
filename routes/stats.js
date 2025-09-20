const express = require('express')
const { protect, admin } = require('../middleware/auth')
const { getStats } = require('../controllers/stats')

const router = express.Router()
router.use(protect, admin)

router.get('/', getStats)

module.exports = router
