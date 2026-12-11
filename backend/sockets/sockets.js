const { Server } = require("socket.io");
function invokeSockets(server) {
  const io = new Server(server, { cors: { origin: true, credentials: true } });

  io.on("connection", (socket) => {
    socket.on("joinRoom", (postId) => {
      console.log("room Joining", socket.id);
      socket.join(postId);
    });
    socket.on("leaveRoom", (postId) => {
      socket.leave(postId);
    });
  });
  return io;
}

module.exports = { invokeSockets };
