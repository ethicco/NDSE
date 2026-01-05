const chatHandlers = require('../handlers/chat');
const { getChat, createChat } = require('../services/chats');
const { findUserById } = require('../services/users');

const onConnection = async (io, socket) => {
  console.log(`Socket connected: ${socket.id}`)

  const  { authorId, receiverId } = socket.handshake.query

  const author = await findUserById(authorId);
  const receiver = await findUserById(receiverId);

  if(!author || !receiver) {
    socket.emit('chat_error', {
      code: 'MESSAGE_SEND_FAILED',
      message: 'Пользователи не найдены',
    });
  }

  const chat = await getChat(authorId, receiverId);

  socket.roomId = chat?.id;

  if (!chat) {
    const { id } = await createChat([authorId, receiverId]);

    socket.roomId = id;
  }

  socket.author = author;
  socket.receiver = receiver;

  socket.join(socket.roomId);

  chatHandlers(io, socket);

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
}

module.exports = onConnection;