const { registerUser, logUser } = require('../services/authServices');

const register = async (req, res) => {
  try {
    const result = await registerUser(req.body);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


const log = async(req, res) =>{
    try {
        const result = await logUser(req.body);
        res.json(result)
    } catch (error){
        res.status(400).json({
            error: error.message
        })
    }
}

module.exports = {log, register} ; 