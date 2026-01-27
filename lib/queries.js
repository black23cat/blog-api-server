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

module.exports = { createUser, findUserByUsername, findUserByEmail };
