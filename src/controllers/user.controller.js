const bcrypt = require('bcryptjs');
const userService = require('../services/user.service');
const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');

module.exports = {
  findAll: async (_, res) => {
    const data = await userService.findAll();

    // response FE
    return res.status(200).json({
      isSuccess: true,
      msg: 'Get List User Successfully!',
      data
    })
  },
  findOne: async (req, res) => {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({
        isSuccess: false,
        msg: 'Please enter user id',
        data: null
      })
    }
    try {
      const data = await userService.findOne(id);
      if (!data) {
        return res.status(400).json({
          isSuccess: false,
          msg: 'User not existed',
          data: null
        })
      }
      return res.status(200).json({
        isSuccess: true,
        msg: 'Get User Successfully!',
        data
      })
    } catch (err) {
      return res.status(500).json({
        isSuccess: false,
        msg: err.message,
        data: null
      })
    }
  },
  login: async (req, res) => {
    const { email, password } = req.body?.data || {};

    try {
      // valid email
      const user = await userService.findEmail(email);
      if(!user) {
        return res.status(400).json({
          isSuccess: false,
          msg: 'Email or password are wrong',
          data: null
        })
      }
      // valid password
      const validPassword = await bcrypt.compare(password, user.password)
      if(!validPassword) {
        return res.status(400).json({
          isSuccess: false,
          msg: 'Email or password are wrong',
          data: null
        })
      }

      const payload = {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        country: user.country,
        address: user.address,
        state: user.state,
        role: user.role,
      }
      const access_token = generateAccessToken(payload);
      const refresh_token = generateRefreshToken(payload);

      return res.status(200).json({
        isSuccess: true,
        msg: 'Login Successfully!',
        data: {
          access_token,
          refresh_token 
        }
      })
    } catch (err) {
      return res.status(500).json({
        isSuccess: false,
        msg: err.message,
        data: null
      })
    }
  },
  create: async (req, res) => {
    const { email, password, first_name, last_name, address, country, state, role } = req.body?.data || {};

    // validate incomming data
    if (!email) {
      return res.status(400).json({
        isSuccess: false,
        msg: 'Please enter email',
        data: null
      })
    };

    if (!password) {
      return res.status(400).json({
        isSuccess: false,
        msg: 'Please enter password',
        data: null
      })
    }

    // validate email existed
    const emailExisted = await userService.findEmail(email);
    if(emailExisted) {
       return res.status(400).json({
        isSuccess: false,
        msg: 'Email already exsits',
        data: null
      })
    }

    // hash passord
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    try {
      const payload = {
        email, 
        password: hashPassword, 
        first_name, 
        last_name, 
        address, 
        country, 
        state, 
        role
      }
      const data = await userService.create(payload);
      return res.status(200).json({
        isSuccess: true,
        msg: 'Register Successfully!',
        data
      })
    } catch (err) {
      return res.status(500).json({
        isSuccess: false,
        msg: err.message,
        data: null
      })
    }
  },
  delete: async (req, res) => {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({
        isSuccess: false,
        msg: 'Please enter user id',
        data: null
      })
    }
    try {
      const data = await userService.delete(id);
      return res.status(200).json({
        isSuccess: true,
        msg: 'Delete User Successfully!',
        data: {
          _id: data._id
        }
      })
    } catch (err) {
      return res.status(500).json({
        isSuccess: false,
        msg: err.message,
        data: null
      })
    }
  },
  update: async (req, res) => {
    const { first_name, last_name, address, country, state, role } = req.body?.data || {};
    const id = req.params.id;

    // TODO: validate incomming data
    if (!id) {
      return res.status(400).json({
        isSuccess: false,
        msg: 'Please enter user id',
        data: null
      })
    }

    const payload = {};
    if (first_name) payload.first_name = first_name;
    if (last_name) payload.last_name = last_name;
    if (address) payload.address = address;
    if (country) payload.country = country;
    if (state) payload.state = state;
    if (role) payload.role = role;

    try {
      const data = await userService.update(id, payload);
      return res.status(200).json({
        isSuccess: true,
        msg: 'Update User Successfully!',
        data
      })
    } catch (err) {
      return res.status(500).json({
        isSuccess: false,
        msg: err.message,
        data: null
      })
    }
  },
};