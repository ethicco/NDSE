const ChatModel = require('../models/chats')

const getChat = (author, receiver) => {
  return ChatModel.findOne({ users: [author, receiver] }).select(['id']);
}

const createChat = async (users) => {
  return ChatModel.create({ users });
}

const sendMessage = async (chatId, author, text) => {
  return ChatModel.updateOne(
    { _id: chatId }, 
    { $push: { messages: { author, text } } },
    { new: true }
  )
}

const getChatById = async (id) => {
  return ChatModel.findById(id);
}

module.exports = {
  getChat,
  createChat,
  sendMessage,
  getChatById
}