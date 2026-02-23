const { prisma } = require('../lib/prisma.js');

async function findUserByUsername(username) {
  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });
  return user;
}
async function findUserByEmail(email) {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  return user;
}

async function createUser(fullname, username, email, password) {
  const user = await prisma.user.create({
    data: {
      fullname,
      username,
      email,
      password,
    },
  });
  return user;
}

async function newPost(title, text, status, username) {
  const post = await prisma.user.update({
    where: { username: username },
    data: {
      post: {
        create: {
          title,
          text,
          published: status,
        },
      },
    },
  });
  return post;
}

async function deletePost(postId) {
  const deletedPost = await prisma.post.delete({
    where: { id: Number(postId) },
  });
  return deletedPost;
}

async function getPublishedPosts() {
  const posts = await prisma.post.findMany({
    where: {
      published: 'Published',
    },
  });
  return posts;
}

async function getAllPosts() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'asc' },
  });
  return posts;
}

async function getPostById(postId) {
  const post = await prisma.post.findUnique({
    where: {
      id: Number(postId),
    },
    include: { comments: { orderBy: { createdAt: 'asc' } } },
  });
  return post;
}

async function postComment(postId, username, comment) {
  const postedComment = await prisma.comment.create({
    data: {
      text: comment,
      username,
      postId: Number(postId),
    },
  });
  return postedComment;
}

async function updateComment(commentId, value) {
  const updatedComment = await prisma.comment.update({
    where: { id: Number(commentId) },
    data: { text: value },
  });
  return updatedComment;
}

async function deleteComment(commentId) {
  const deletedComment = await prisma.comment.delete({
    where: { id: Number(commentId) },
  });
  return deletedComment;
}

async function editPost(id, title, text, status) {
  const editedPost = await prisma.post.update({
    where: { id: Number(id) },
    data: {
      title,
      text,
      published: status,
    },
  });
  return editedPost;
}

module.exports = {
  createUser,
  findUserByUsername,
  findUserByEmail,
  getPublishedPosts,
  newPost,
  deletePost,
  editPost,
  getAllPosts,
  getPostById,
  postComment,
  updateComment,
  deleteComment,
};
