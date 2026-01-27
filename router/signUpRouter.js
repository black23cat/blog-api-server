const { Router } = require('express');
const signUpController = require('../controller/signUpController');

const signUpRouter = Router();

signUpRouter.post('/', signUpController.signupPost);

module.exports = signUpRouter;
