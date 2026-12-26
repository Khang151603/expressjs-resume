const jwt = require('jsonwebtoken');
const userService = require('../services/user.service');
const { getToken } = require('../utils/getToken');

module.exports = async function (req, res, next) {
  const token = getToken(req);
  if (!token) {
    return res.status(403).json({
      isSuccess: false,
      msg: "Access Denied",
      data: null
    })
  }

  try {
    const user = jwt.verify(token, process.env.TOKEN_SECRET);
    if (!user) {
      return res.status(403).json({
        isSuccess: false,
        msg: "Access Denied",
        data: null
      })
    }
    const emailExisted = await userService.findEmail(user.email);
    if (!emailExisted) {
      return res.status(403).json({
        isSuccess: false,
        msg: "Access Denied",
        data: null
      })
    }
    next();
  } catch (err) {
    return res.status(401).json({
      isSuccess: false,
      msg: "Invalid Token",
      data: null
    })
  }
}