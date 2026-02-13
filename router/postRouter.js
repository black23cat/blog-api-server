const { Router } = require('express');
const controller = require('../controller/apiController');

const postRouter = Router();

postRouter.get('/', controller.getAllPosts);
postRouter.get('/:postId', controller.post);
postRouter.post('/:postId/comment/:username/create', controller.writeComment);
postRouter.post('/:postId/comment/:commentId/update', controller.editComment);
postRouter.delete('/:postId/comment/:commentId', controller.deleteComment);

module.exports = postRouter;
