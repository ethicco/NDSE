const ChatModel = require('../models/chats')

const getChat = (users) => {
  return ChatModel.findOne({ users });
}

const createMessage = async (data) => {
  return ChatModel.create({
    users: [data.authorId, data.receiverId],
    messages: {
      author: authorId,
      text: data.text,
    }
  })
}

const messageHistoryList = async (id) => {
  return ChatModel.findById(id)
}

module.exports = {
  getChat,
  createMessage,
  messageHistoryList
}