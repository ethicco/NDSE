const UserModel = require('../models/users')

const createUser = async (data) => {
  return UserModel.create(data);
}

const findByEmail = async (email) => {
  return UserModel.findOne({ email })
}

const findUserById = async (id) => {
  return UserModel.findById(id)
}

module.exports = {
  createUser,
  findByEmail,
  findUserById
}