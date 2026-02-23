const queries = require('../lib/queries');
const passport = require('passport');

function allPosts(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user || user.role !== 'Admin') {
      return res.status(403).json('Must be admin to view this posts.');
    }
    try {
      const fetchPosts = async () => {
        const posts = await queries.getAllPosts();
        return res.json(posts);
      };
      fetchPosts();
    } catch (err) {
      next(err);
    }
  })(req, res, next);
}

function singlePost(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user || user.role !== 'Admin') {
      return res.status(403).json('Must be admin to view this posts.');
    }
    try {
      const fetchPost = async () => {
        const { postId } = req.params;
        const post = await queries.getPostById(postId);
        return res.json(post);
      };
      fetchPost();
    } catch (err) {
      next(err);
    }
  })(req, res, next);
}

function newPost(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user || user.role !== 'Admin') {
      return res.status(403).json('Must be admin to Create a new posts.');
    }
    try {
      const createPost = async () => {
        const { title, text, status } = req.body;
        const { username } = user;
        const posts = await queries.newPost(title, text, status, username);
        return res.status(201).end();
      };
      createPost();
    } catch (err) {
      next(err);
    }
  })(req, res, next);
}

function editPost(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user || user.role !== 'Admin') {
      return res.status(403).json('Must be admin to Edit a posts.');
    }
    try {
      const editPost = async () => {
        const { title, text, status } = req.body;
        const { postId } = req.params;
        const posts = await queries.editPost(postId, title, text, status);
        return res.status(201).end();
      };
      editPost();
    } catch (err) {
      next(err);
    }
  })(req, res, next);
}

function removePost(req, res, next) {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user || user.role !== 'Admin') {
      return res.status(403).json('Must be admin to Delete a posts.');
    }
    try {
      const deletePost = async () => {
        const { postId } = req.params;
        const deletedPost = await queries.deletePost(postId);
        return res.status(201).end();
      };
      deletePost();
    } catch (err) {
      next(err);
    }
  })(req, res, next);
}

module.exports = {
  allPosts,
  singlePost,
  newPost,
  editPost,
  removePost,
};
