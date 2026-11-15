const { Server } = require("socket.io");
function invokeSockets(server) {
  const io = new Server(server, { cors: { origin: true, credentials: true } });

  io.on("connection", (socket) => {
    console.log("Sockets Connected");
    socket.on("joinRoom", (postId) => {
      socket.join(postId);
      console.log("user Joined the Room", postId);
    });
    socket.on("leaveRoom", (postId) => {
      socket.leave(postId);
    });
  });
  return io;
}

module.exports = { invokeSockets };
