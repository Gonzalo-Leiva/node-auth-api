const { registerUser, logUser } = require('./auth.services.js');

const register = async (req, res) => {
  try {
    const result = await registerUser(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const log = async (req, res, next) => {
  try {
    const result = await logUser(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    const result = await logout(refreshToken);

    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { log, register, logout };
