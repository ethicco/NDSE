const express = require('express');
const passport = require('passport')

const fileMulter = require('../../middleware/file');
const { 
  advertisementsController,
  advertisementByIdController,
  advertisementCreateController
} = require('../../controllers/advertisements');

const advertisementRoute = express.Router();

advertisementRoute.get('/', advertisementsController);
advertisementRoute.get('/:id', advertisementByIdController);

advertisementRoute.post(
  '/', 
  passport.authenticate('local', { session: true }), 
  fileMulter.array('files', 3),
  advertisementCreateController
);

module.exports = advertisementRoute;
