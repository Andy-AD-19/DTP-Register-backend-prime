const express = require('express')
const { protect, admin } = require('../middleware/auth')
const {
	createDTP,
	getMyDTPs,
	getAllDTPs,
	updateDTPStatus,
} = require('../controllers/dtps')

const router = express.Router()
router.use(protect) // All routes protected

router.post('/', createDTP) // User create
router.get('/mine', getMyDTPs) // User get own

router.get('/', admin, getAllDTPs) // Admin get all
router.patch('/:id/status', admin, updateDTPStatus) // Admin update

module.exports = router
