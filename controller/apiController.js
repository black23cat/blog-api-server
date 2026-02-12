const queries = require('../lib/queries');
const passport = require('passport');

async function getAllPosts(req, res, next) {
  try {
    const posts = await queries.getPosts();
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

module.exports = {
  getAllPosts,
  post,
  user,
};
