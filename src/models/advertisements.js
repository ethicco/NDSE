const { Schema, model } = require('mongoose');
const UserModel = require('./users');

const advertisementScheme = new Schema({
  shortTitle: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: false,
    trim: true,
  },
  images: {
    type: [String],
    required: false,
    trim: true
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: UserModel,
    required: true,
  },
  tags: {
    type: [String],
    required: false,
    trim: true,
  },
  isDeleted: {
    type: Boolean,
    required: true,
    default: false,
  }
}, {
  timestamps: true,
})

module.exports = model('Advertisement', advertisementScheme);