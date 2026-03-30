const { findUserEmail, createUser } = require('../users/user.repository');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { regiSch, logSch } = require('../../shared/validator/auth.validator');
const { findTokens, deleteTokens } = require('../token/token.repository');

const registerUser = async (data) => {
  const parsed = regiSch.parse(data);
  const { email, password, name } = parsed;

  if (!email || !password) {
    throw new Error('Email y password requeridos');
  }

  const existingUser = await findUserEmail(email);
  if (existingUser) {
    throw new Error('El usuario ya existe');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({
    email,
    password: hashedPassword,
    name,
  });

  return {
    message: 'Usuario creado',
    user: {
      id: user.id,
      name: user.name,
    },
  };
};

const logUser = async (data) => {
  const parsed = logSch.parse(data);
  const { email, password } = parsed;

  if (!email || !password) {
    throw new Error('Email y password requeridos');
  }

  const User = await findUserEmail(email);

  if (!User) {
    throw new Error('usuario no encontrado');
  }

  const isValid = await bcrypt.compare(password, User.password);

  if (!isValid) {
    throw new Error('Password incorrecto');
  }

  const accesToken = jwt.sign({ userId: User.id }, process.env.JWT_SECRET, {
    expiresIn: '15m',
  });

  const refreshToken = jwt.sign({ userId: User.id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  const hashedRefresh = await bcrypt.hash(refreshToken, 10);
  await prisma.refreshToken.create({
    data: {
      token: hashedRefresh,
      userId: User.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    message: 'login exitoso',
    accesToken,
    refreshToken,
  };
};

const refreshToken = async (token) => {
  if (!token) throw new Error('no token');

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const tokens = await findTokens(decoded.userId);

  let validToken = null;

  for (let t of tokens) {
    const match = await bcrypt.compare(token, t.token);
    if (match) {
      validToken = t;
      break;
    }
  }

  if (!validToken) throw new Error('refresh Invalido');

  const newAccessToken = jwt.sign(
    { userId: decoded.userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' },
  );

  return { accesToken: newAccessToken };
};

const logout = async (refreshToken) => {
  const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

  const tokens = await findTokens(decoded.userId);

  for (let t of tokens) {
    const match = await bcrypt.compare(refreshToken, t.token);
    if (match) {
      await deleteTokens(decoded.id);
    }
  }

  return { message: 'logout exitoso' };
};

module.exports = {
  registerUser,
  logUser,
  logout,
  refreshToken,
};
