const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  first_name: {
    type: String
  },
  last_name: {
    type: String
  },
  email: {
    type: String,
    require: true
  },
  password: {
    type: String,
    require: true
  },
  country: {
    type: String
  },
  address: {
    type: String
  },
  state: {
    type: String
  },
  role: {
    type: String
  },
  created_by: {
    type: String,
    default: Date.now
  },
  updated_by: {
    type: String,
    default: Date.now
  },
});

module.exports = mongoose.model('user', userSchema)