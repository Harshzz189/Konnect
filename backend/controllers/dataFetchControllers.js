const { Posts } = require("../models/PostSchema");

async function getPosts(req, res) {
  const userId = req.user._id;
  try {
    const totalTasks = await Posts.find({
      $or: [
        { createdBy: userId },
        { visibility: "Everyone" },
        { "visibleTo._id": userId },
      ],
    }).sort({
      createdAt: -1,
    });
    return res.status(200).json({
      data: { data: totalTasks, id: userId },
      task: "all user eligible tasks fetched",
      error: null,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({
      data: null,
      task: "task Fetching was Failed",
      error: err.message,
    });
  }
}
async function getMyPosts(req, res) {
  const userId = req.user._id;
  try {
    const myTasks = await Posts.find({ createdBy: userId }).sort({
      createdAt: -1,
    });
    return res.status(200).json({
      data: myTasks,
      task: "user fetched his ownershipped tasks",
      error: null,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({
      data: null,
      task: "user failed fetch his own tasks",
      error: err.message,
    });
  }
}
module.exports = { getPosts, getMyPosts };
