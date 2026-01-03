const express = require('express');


const { signUpController } = require('../../controllers/signup');
const { signInController } = require('../../controllers/signin');

const authRoute = express.Router();

authRoute.post('/signup', signUpController);
authRoute.post('/signin', signInController);

module.exports = authRoute;