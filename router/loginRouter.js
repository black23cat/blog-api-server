const { Router } = require('express');
const loginController = require('../controller/loginController');

const loginRouter = Router();

loginRouter.post(
  '/',
  loginController.loginPostValidation,
  loginController.loginPostAuth
);

module.exports = loginRouter;
