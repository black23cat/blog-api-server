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
    include: {
      comments: true,
    },
  });
  return post;
}

module.exports = {
  createUser,
  findUserByUsername,
  findUserByEmail,
  getPosts,
  getPostById,
};
