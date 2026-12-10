const { Server } = require("socket.io");
function invokeSockets(server) {
  const io = new Server(server, { cors: { origin: true, credentials: true } });

  io.on("connection", (socket) => {
    socket.on("joinRoom", (postId) => {
      socket.join(postId);
    });
    socket.on("leaveRoom", (postId) => {
      socket.leave(postId);
    });
  });
  return io;
}

module.exports = { invokeSockets };
