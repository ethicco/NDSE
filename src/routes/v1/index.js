const express = require('express');

const authRoute = require('./auth');
const advertisementRoute = require('./advertisements');

const routerApi = express.Router();

routerApi.use('/auth', authRoute);
routerApi.use('/advertisements', advertisementRoute);

module.exports = routerApi;