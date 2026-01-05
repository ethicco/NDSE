const express = require('express');

const fileMulter = require('../../middleware/file');
const { 
  advertisementsController,
  advertisementByIdController,
  advertisementCreateController,
  advertisementRemoveByIdController
} = require('../../controllers/advertisements');

const advertisementRoute = express.Router();

advertisementRoute.get('/', advertisementsController);
advertisementRoute.get('/:id', advertisementByIdController);

advertisementRoute.post(
  '/', 
  fileMulter.array('files', 3),
  advertisementCreateController
);

advertisementRoute.delete('/:id', advertisementRemoveByIdController);

module.exports = advertisementRoute;
