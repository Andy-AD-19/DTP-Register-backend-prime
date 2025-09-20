const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
	name: { type: String, required: true },
	email: { type: String, required: true, unique: true },
	hashedPassword: { type: String, required: true },
	role: { type: String, enum: ['user', 'admin'], default: 'user' },
	createdAt: { type: Date, default: Date.now },
})

userSchema.pre('save', async function (next) {
	if (!this.isModified('hashedPassword')) return next()
	this.hashedPassword = await bcrypt.hash(this.hashedPassword, 12)
	next()
})

userSchema.methods.comparePassword = async function (candidatePassword) {
	return bcrypt.compare(candidatePassword, this.hashedPassword)
}

module.exports = mongoose.model('User', userSchema)
