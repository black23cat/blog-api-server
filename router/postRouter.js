const { Router } = require('express');
const controller = require('../controller/apiController');

const postRouter = Router();

postRouter.get('/', controller.getAllPosts);
postRouter.get('/:postId', controller.post);

module.exports = postRouter;
