const { JWT_SECRET } = require('../config')
const jwt = require('jsonwebtoken');

const buildToken = (user) => {
	const payload = {
		subject: user.id,
		username: user.username,
		role: user.role
	}
	const options = {
		expiresIn: '1d',
	}
	return jwt.sign(payload, JWT_SECRET ,options)
}

module.exports = {
	buildToken
}