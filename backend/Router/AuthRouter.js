const express = require('express');
const AuthRouter = express.Router();
const { UserloginController } = require('../Controllers/UserController');
const {UserSignUpController} = require('../Controllers/UserController');

AuthRouter.use('/login', UserloginController);
AuthRouter.use('/signup', UserSignUpController);

exports.AuthRouter= AuthRouter;