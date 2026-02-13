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

async function getPosts() {
  const posts = await prisma.post.findMany({
    where: {
      published: 'Published',
    },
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

module.exports = {
  createUser,
  findUserByUsername,
  findUserByEmail,
  getPosts,
  getPostById,
  postComment,
  updateComment,
  deleteComment,
};
