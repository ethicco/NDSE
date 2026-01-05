const { Schema, model } = require('mongoose');
const UserModel = require('./users');


const MessageScheme = new Schema({
  author: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: UserModel,
  },
  sentAt: {
    type: Date,
    required: true,
    default: Date.now
  },
  text: {
    type: String,
    required: true,
    trim: true
  },
  readAt: {
    type: Date,
    required: false
  }
})


const chatScheme = new Schema({
  users: [{
    type: Schema.Types.ObjectId,
    ref: UserModel,
    required: true
  }],
  messages: {
    type: [MessageScheme],
    required: false,
  }
}, { timestamps: { createdAt: true, updatedAt: false }});

chatScheme.index({ users: 1 }, {
  unique: true,
  partialFilterExpression: {users: { $size: 2 }}
})

module.exports = model('Chat', chatScheme);