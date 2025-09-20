const User = require('../models/User')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
	const { name, email, password } = req.body
	if (!name || !email || !password)
		return res.status(400).json({ msg: 'Missing fields' })

	const existing = await User.findOne({ email })
	if (existing) return res.status(400).json({ msg: 'User exists' })

	const user = await User.create({ name, email, hashedPassword: password }) // Pre-save hashes it
	const token = jwt.sign(
		{ id: user._id, role: user.role },
		process.env.JWT_SECRET,
		{ expiresIn: process.env.JWT_EXPIRY }
	)
	res
		.status(201)
		.json({ token, user: { id: user._id, name, email, role: user.role } })
}

const login = async (req, res) => {
	const { email, password } = req.body
	const user = await User.findOne({ email })
	if (!user || !(await user.comparePassword(password)))
		return res.status(401).json({ msg: 'Invalid credentials' })

	const token = jwt.sign(
		{ id: user._id, role: user.role },
		process.env.JWT_SECRET,
		{ expiresIn: process.env.JWT_EXPIRY }
	)
	res.json({
		token,
		user: { id: user._id, name: user.name, email, role: user.role },
	})
}

module.exports = { register, login }
