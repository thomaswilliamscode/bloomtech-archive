module.exports = {
	JWT_SECRET: process.env.JWT_SECRET || 'keep it secret, keep it safe!',
	BCRYPT_ROUNDS: process.env.BCRYPT_ROUNDS || 10,
};
