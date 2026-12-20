const UserModel = require('../models/user.model');

module.exports = {
  findAll: async () => {
    const data = await UserModel.find({}).sort({ data: -1 })
    return data;
  },
  findOne: async (id) => {
    const data = UserModel.findById(id);
    return data;
  },
  create: async (payload = {}) => {
    const data = new UserModel(payload)
    return data.save();
  },
  delete: async (id) => {
    const data = UserModel.findByIdAndDelete(id);
    return data;
  },
  update: async (id, payload = {}) => {
    const data = await UserModel.findByIdAndUpdate(
      { _id: id},
      { $set: payload },
      { returnDocument: 'after' }
    );
    return data;
  },
  findEmail: async (email) => {
    const data = await UserModel.findOne({ email });
    return data;
  },
};