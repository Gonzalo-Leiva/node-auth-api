const prisma = require('../../database/db');

const findTokens = async (userId) => {
  return prisma.refreshToken.findMany({
    where: { userId },
  });
};

const deleteTokens = async (userId) => {
  return prisma.refreshToken.deleteMany({
    where: { userId },
  });
};

module.exports = {
  findTokens,
  deleteTokens,
};
