const jwt = require('jsonwebtoken');

const generateAccessToken = (payload) => {
  const token = jwt.sign(
    payload,
    process.env.TOKEN_SECRET,
    {
      expiresIn: 60 * 20
    }
  )
  return token;
}

const generateRefreshToken = (payload) => {
  const token = jwt.sign(
    payload,
    process.env.TOKEN_SECRET,
    {
      expiresIn: "7d"
    }
  )
  return token;
}

module.exports = {
  generateAccessToken,
  generateRefreshToken
}
