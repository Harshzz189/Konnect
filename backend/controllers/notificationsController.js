const { Notification } = require("../models/notifcationSchema");
const { User } = require("../models/userSchema");
async function notifyer(userId, post, notification) {
  const time = new Date();
  const data = notification;
  const postId = post._id.toString();
  if (post.visibility === "Everyone") {
    const usersId = await User.distinct("_id", {
      _id: { $ne: userId },
    });
    console.log(userId);
    return { data, postId, usersId, time };
  }
  if (post.visibility === "Restricted") {
    const usersId = post.visibleTo.filter(
      (item) => item._id.toString() !== userId.toString(),
    );
    return { data, postId, usersId, time };
  }
}
async function getNotifications(req, res) {
  const userId = req.user._id;
  console.log("Hi bruyh ");
  try {
    const userNotifications = await Notification.find(
      {
        usersId: { $in: [userId] },
      },
      { usersId: 0 },
    );
    return res.status(200).json({ data: userNotifications, error: null });
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: null, error: "Notifications fetching failed" });
  }
}
module.exports = { notifyer, getNotifications };
