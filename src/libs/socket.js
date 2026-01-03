const onConnection = (io, socket) => {
  console.log(`Socket connected: ${socket.id}`)

  const  { roomId, userName } = socket.handshake.query

  socket.roomId = roomId;
  socket.userName = userName;

  socket.join(roomId);

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
}

module.exports = onConnection;