const express = require('express');
const authRouter = express.Router();
const { register, login } = require('../Controllers/authControllers.js');

authRouter.post('/signup', register);
authRouter.post('/login', login);

module.exports = { authRouter };