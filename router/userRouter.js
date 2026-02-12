const { Router } = require('express');
const controller = require('../controller/apiController');

const userRouter = Router();

userRouter.get('/validate', controller.user);

module.exports = userRouter;
