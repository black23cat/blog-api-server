const queries = require('../lib/queries');
const passport = require('passport');

async function publishedPost(req, res, next) {
  try {
    const posts = await queries.getPublishedPosts();
    return res.json(posts);
  } catch (err) {
    return next(err);
  }
}

async function post(req, res, next) {
  try {
    const { postId } = req.params;
    const post = await queries.getPostById(postId);
    return res.json(post);
  } catch (error) {
    next(error);
  }
}

async function user(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json('Unauthorized');
    return res.json(user);
  })(req, res, next);
}

async function writeComment(req, res, next) {
  try {
    const { postId, username } = req.params;
    const { comment } = req.body;
    await queries.postComment(postId, username, comment);
    return res.status(201).json(201);
  } catch (error) {
    next(error);
  }
}

async function editComment(req, res, next) {
  try {
    const { commentId } = req.params;
    const value = req.body['edit-comment'];
    const updated = await queries.updateComment(commentId, value);
    return res.status(201).end();
  } catch (error) {
    next(error);
  }
}

async function deleteComment(req, res, next) {
  try {
    const { commentId } = req.params;
    await queries.deleteComment(commentId);
    return res.status(204).json(204);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  publishedPost,
  post,
  user,
  writeComment,
  editComment,
  deleteComment,
};
