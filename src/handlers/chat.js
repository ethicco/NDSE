const { getChatById } = require('../services/chats');

const chatHandlers = (io, socket) => {
  const { roomId, author } = socket
  
  socket.on('getHistory', async () => {
    const chat = await getChatById(roomId);

    io.to(roomId).emit('chatHistory', JSON.stringify({ messages: chat.messages }, null, 2));
    socket.emit('chatHistory', JSON.stringify({ messages: chat.messages }, null, 2));
  })
  
  socket.on('sendMessage', async (msg) => {
    const data = JSON.parse(msg);
    
    await sendMessage(roomId, author.id, data.text);

    io.to(roomId).emit('newMessage', JSON.stringify({ author: author.name, text: data.text }, null, 2));
    socket.emit('newMessage', JSON.stringify({ author: author.name, text: data.text }, null, 2));
  })
}

module.exports = chatHandlers;