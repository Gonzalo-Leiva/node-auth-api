const prisma = require('../../database/db');

const findUserEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

const createUser = async (data) => {
  return await prisma.user.create({
    data,
  });
};

module.exports = {
  findUserEmail,
  createUser,
};
