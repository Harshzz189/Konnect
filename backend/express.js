require("dotenv").config();
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { connectDb } = require("./config/database");
const { Auth } = require("./Middlewares/Auth");
const { postAccess2 } = require("./Middlewares/Permission");
const { adminAuth } = require("./Middlewares/adminAuth");
const EventEmitter = require("events");
const postEvents = new EventEmitter();
const {
  login,
  signUp,
  isAuthorised,
  logOut,
} = require("./controllers/authController");
const {
  createPost,
  likePost,
  deletePost,
  editPost,
  commentPost,
  fetchLogs,
} = require("./controllers/postControllers");
const {
  adminSignUp,
  adminLogIn,
  fetchAdminData,
  adminLogout,
} = require("./controllers/adminController");
const { getPosts, getMyPosts } = require("./controllers/dataFetchControllers");
const { invokeSockets } = require("./sockets/sockets");
const { getNotifications } = require("./controllers/notificationsController");
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
app.set("postEvents", postEvents);
app.get("/getTasks", Auth, async (req, res) => {
  getPosts(req, res);
});
app.get("/myTasks", Auth, async (req, res) => {
  getMyPosts(req, res);
});

app.post("/signUp", (req, res) => {
  signUp(req, res);
});
app.post("/logIn", (req, res) => {
  login(req, res);
});
app.get("/auth", Auth, (req, res) => {
  isAuthorised(req, res);
});
app.get("/logout", Auth, (req, res) => {
  logOut(req, res);
});
app.post("/adminSignUp", (req, res) => {
  adminSignUp(req, res);
});
app.post("/adminLogIn", (req, res) => {
  adminLogIn(req, res);
});
app.get("/fetchAdminData", adminAuth, async (req, res) => {
  fetchAdminData(req, res);
});
app.get("/adminLogout", adminAuth, async (req, res) => {
  adminLogout(req, res);
});
app.post("/commentPost/:postId", Auth, postAccess2, (req, res) => {
  commentPost(req, res);
});
app.post("/createPost", Auth, async (req, res) => {
  createPost(req, res);
});
app.post("/likePost/:postId", Auth, postAccess2, async (req, res) => {
  likePost(req, res);
});
app.post("/deletePost/:postId", Auth, postAccess2, (req, res) => {
  deletePost(req, res);
});
app.post("/editPost/:postId", Auth, postAccess2, (req, res) => {
  editPost(req, res);
});
app.get("/getLogs", Auth, (req, res) => {
  fetchLogs(req, res);
});
app.get("/getNotifications", Auth, (req, res) => {
  getNotifications(req, res);
});
const server = app.listen(5050, () => {
  connectDb();
});
const io = invokeSockets(server);
postEvents.on("updateDislike", (values) => {
  io.to(values.postId).emit("updateDislikeFE", values.data);
});

postEvents.on("updateLike", (values) => {
  console.log("updated Like socket");
  io.to(values.postId).emit("updateLikeFE", values.data);
});
postEvents.on("editedPost", (values) => {
  console.log("edit post socket");
  io.to(values.postId).emit("editedPostFE", values.data);
});
postEvents.on("deletedPost", (values) => {
  io.to(values.postId).emit("deletedPostFE", values.data);
});
postEvents.on("commentedPost", (values) => {
  io.to(values.postId).emit("updateCommentFE", values.data);
});
postEvents.on("postCreated", (values) => {
  io.emit("createPostFE", values.data);
});
postEvents.on("updateLog", (values) => {
  io.to(values.userId).emit("updateLogsFE", values.data);
});
postEvents.on("postNotification", (values) => {
  console.log(values.notifications.postId, "Hi bruh");
  io.to(values.notifications.postId)
    .except(values.userId)
    .emit("updateNotificationsFE", {
      _id: values.notifications.postId || null,
      data: values.notifications.data || null,
      time: values.notifications.time || null,
    });
});
app.set("io", io);
module.exports = { app };
