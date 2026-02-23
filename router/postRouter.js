const { Router } = require('express');
const controller = require('../controller/apiController');

const postRouter = Router();

postRouter.get('/', controller.publishedPost);
postRouter.get('/:postId', controller.post);
postRouter.post('/:postId/comment/:username/create', controller.writeComment);
postRouter.post('/comment/:commentId/update', controller.editComment);
postRouter.delete('/comment/:commentId', controller.deleteComment);

module.exports = postRouter;
