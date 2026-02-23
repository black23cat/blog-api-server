const { Router } = require('express');
const controller = require('../controller/adminController');

const adminRouter = Router();

adminRouter.get('/posts', controller.allPosts);
adminRouter.get('/posts/:postId', controller.singlePost);
adminRouter.put('/posts/:postId', controller.editPost);
adminRouter.post('/posts', controller.newPost);
adminRouter.delete('/posts/:postId', controller.removePost);

module.exports = adminRouter;
