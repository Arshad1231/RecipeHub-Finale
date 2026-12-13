const express = require('express');
const SetupRouter = express.Router();
const { StartupController } = require('../Controllers/SetupController');

SetupRouter.get('/setup', StartupController);

exports.SetupRouter = SetupRouter;



