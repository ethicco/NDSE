const { Schema, model } = require('mongoose');

const userScheme = new Schema({
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    required: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    required: true,
    trim: true,
  },
  contactPhone: {
    type: String,
    required: false,
    trim: true,
  }
})

module.exports = model('User', userScheme);