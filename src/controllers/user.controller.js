const userService = require('../services/user.service');

module.exports = {
  findAll: async (req, res) => {
    // code logic validate incomming data

    // go to servicer to interactive with db
    const data = await userService.findAll();

    // response FE
    return res.status(200).json({
      isSuccess: true,
      msg: 'Get Successfully!',
      data
    })
  }
};