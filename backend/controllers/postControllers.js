const { User } = require("../models/userSchema");
const { Posts } = require("../models/PostSchema");
const { notifyer } = require("./notificationsController");
const { Notification } = require("../models/notifcationSchema");
async function commentPost(req, res) {
  const { comment } = req.body;
  const _id = req.params.postId;
  const userName = req.user.userName;
  const userId = req.user._id;
  try {
    if (!comment || !comment.trim()) {
      return res.status(400).json({
        data: _id,
        log: "Attempted to create Comment",
        error: "Comment was Empty ",
      });
    } else {
      const updatedComment = await Posts.findByIdAndUpdate(
        _id,
        {
          $push: {
            comments: {
              comment: comment,
              userName: userName,
              userId: userId,
              time: new Date(),
            },
          },
        },
        {
          returnDocument: "after",
        },
      );
      const userUpdate = await User.findByIdAndUpdate(
        userId,
        {
          $push: {
            activityLog: {
              logData: `you commented on the post ${updatedComment.title}`,
              time: new Date(),
            },
          },
        },
        { returnDocument: true },
      );
      const notifications = await notifyer(
        userId,
        updatedComment,
        `${userName} commented on post ${updatedComment.title}`,
      );
      await Notification.create(notifications);
      req.app
        .get("postEvents")
        .emit("postNotification", { notifications, userId });
      req.app
        .get("postEvents")
        .emit("commentedPost", { postId: _id, data: updatedComment });
      req.app.get("postEvents").emit("updateLog", {
        userId,
        data: userUpdate.activityLog,
      });
      return res.status(200).json({ data: updatedComment, error: null });
    }
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({ data: _id, error: err.message });
  }
}
async function createPost(req, res) {
  const userId = req.user._id;
  const userName = req.user.userName;
  const {
    title,
    description,
    privacy,
    visibility,
    visibleTo,
    accessibility,
    accessibleTo,
  } = req.body;
  try {
    let visibleUserData = [];
    let accessibleUserData = [];
    let errorData = [];
    if (visibility === "Restricted") {
      for (const userName of visibleTo) {
        const response = await User.findOne(
          { userName },
          { _id: true, userName: true },
        );

        if (response) {
          visibleUserData.push(response);
        } else if (!errorData.includes(userName)) {
          errorData.push(userName);
        }
      }
    }

    if (accessibility === "Restricted") {
      for (const userName of accessibleTo) {
        const response = await User.findOne(
          { userName },
          { _id: true, userName: true },
        );

        if (response) {
          accessibleUserData.push(response);
        } else if (!errorData.includes(userName)) {
          errorData.push(userName);
        }
      }
    }
    const newTask = await Posts.create({
      title,
      description,
      createdBy: req.user._id,
      privacy,
      likes: { count: 0, usersId: [] },
      comments: [],
      accessibility,
      accessibleTo: accessibleUserData,
      visibleTo: visibleUserData,
      visibility,
      userName: req.user.userName,
    });
    const userUpdate = await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          activityLog: {
            logData: `you created the post ${newTask.title}`,
            time: new Date(),
          },
        },
      },
      { returnDocument: true },
    );
    if (!visibility === "Owner") {
      const notifications = await notifyer(
        userId,
        newTask,
        `${userName} posted t ${newTask.title}`,
      );
      await Notification.create(notifications);
      req.app
        .get("postEvents")
        .emit("postNotification", { notifications, userId });
    }
    req.app.get("postEvents").emit("updateLog", {
      userId,
      data: userUpdate.activityLog,
    });
    req.app
      .get("postEvents")
      .emit("postCreated", { postId: newTask._id, data: newTask });
    return res.status(201).json({
      data: newTask,
      task: "task Creation Succeded",
      error: errorData.length === 0 ? null : errorData,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({
      data: null,
      task: "task Creation Failed",
      log: "",
      error: err.message,
    });
  }
}
async function likePost(req, res) {
  const _id = req.params.postId;
  const userId = req.user._id;
  const userName = req.user.userName;
  try {
    const isExistedLike = await Posts.findOne({
      _id: _id,
      "likes.usersId": userId,
    });
    if (isExistedLike) {
      const updatedDislike = await Posts.findByIdAndUpdate(
        _id,
        { $inc: { "likes.count": -1 }, $pull: { "likes.usersId": userId } },
        { returnDocument: "after" },
      );
      const userUpdate = await User.findByIdAndUpdate(
        userId,
        {
          $push: {
            activityLog: {
              logData: `you disLiked the post ${updatedDislike.title}`,
              time: new Date(),
            },
          },
        },
        { returnDocument: true },
      );
      const notifications = await notifyer(
        userId,
        updatedDislike,
        `${userName} disliked the post ${updatedDislike.title}`,
      );
      await Notification.create(notifications);
      req.app
        .get("postEvents")
        .emit("postNotification", { notifications, userId });
      req.app.get("postEvents").emit("updateLog", {
        userId,
        data: userUpdate.activityLog,
      });
      req.app
        .get("postEvents")
        .emit("updateDislike", { postId: _id, data: updatedDislike });
      return res.status(200).json({
        data: updatedDislike,
        log: "user disliked the post",
        error: null,
      });
    }
    const updatedLike = await Posts.findByIdAndUpdate(
      _id,
      { $inc: { "likes.count": 1 }, $push: { "likes.usersId": userId } },
      { returnDocument: "after" },
    );
    const userUpdate = await User.findByIdAndUpdate(
      userId,
      {
        $push: {
          activityLog: {
            logData: `you liked the post ${updatedLike.title}`,
            time: new Date(),
          },
        },
      },
      { returnDocument: true },
    );
    const notifications = await notifyer(
      userId,
      updatedLike,
      `${userName} liked the  post ${updatedLike.title}`,
    );
    await Notification.create(notifications);
    req.app
      .get("postEvents")
      .emit("postNotification", { notifications, userId });
    req.app.get("postEvents").emit("updateLog", {
      userId,
      data: userUpdate.activityLog,
    });
    req.app
      .get("postEvents")
      .emit("updateLike", { postId: _id, data: updatedLike });
    return res
      .status(200)
      .json({ data: updatedLike, log: "user like post", error: null });
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({ data: _id, log: "", error: err.message });
  }
}
async function editPost(req, res) {
  const userName = req.user.userName;
  const {
    title,
    description,
    privacy,
    visibility,
    visibleTo,
    accessibility,
    accessibleTo,
  } = req.body;
  const _id = req.params.postId;
  const postExists = req.post;
  const userId = req.user._id;
  try {
    if (!req.ownerAccess) {
      return res.status(403).json({
        data: null,
        log: "",
        error: "Unauthorized action you can perform this task",
      });
    } else {
      let visibleUserData = [];
      let accessibleUserData = [];
      let errorData = [];
      if (visibility === "Restricted") {
        for (const userName of visibleTo) {
          const response = await User.findOne(
            { userName },
            { _id: true, userName: true },
          );

          if (!response) {
            if (!errorData.includes(userName)) {
              errorData.push(userName);
            }
            continue;
          }

          const alreadyExists =
            postExists.visibleTo.some((user) => user.userName === userName) ||
            visibleUserData.some((user) => user.userName === userName);

          if (alreadyExists) {
            if (!errorData.includes(userName)) {
              errorData.push(userName);
            }
          } else {
            visibleUserData.push(response);
          }
        }
      }

      if (accessibility === "Restricted") {
        for (const userName of accessibleTo) {
          const response = await User.findOne(
            { userName },
            { _id: true, userName: true },
          );

          if (!response) {
            if (!errorData.includes(userName)) {
              errorData.push(userName);
            }
            continue;
          }

          const alreadyExists =
            postExists.accessibleTo.some(
              (user) => user.userName === userName,
            ) || accessibleUserData.some((user) => user.userName === userName);

          if (alreadyExists) {
            if (!errorData.includes(userName)) {
              errorData.push(userName);
            }
          } else {
            accessibleUserData.push(response);
          }
        }
      }
      const updatedPost = await Posts.findByIdAndUpdate(
        _id,
        {
          title,
          description,
          privacy,
          visibility,
          visibleTo:
            visibility === "Restricted"
              ? visibleUserData
              : postExists.visibleTo,
          accessibility,
          accessibleTo:
            accessibility === "Restricted"
              ? accessibleUserData
              : postExists.accessibleTo,
        },
        { returnDocument: "after" },
      );
      const userUpdate = await User.findByIdAndUpdate(
        userId,
        {
          $push: {
            activityLog: {
              logData: `you edited the post ${updatedPost.title}`,
              time: new Date(),
            },
          },
        },
        { returnDocument: true },
      );
      if (!visibility === "Owner") {
        const notifications = await notifyer(
          userId,
          updatedPost,
          `${userName} edited the post ${updatedPost.title} check whats new..!!`,
        );
        await Notification.create(notifications);
        req.app
          .get("postEvents")
          .emit("postNotification", { notifications, userId });
      }
      req.app.get("postEvents").emit("updateLog", {
        userId,
        data: userUpdate.activityLog,
      });
      req.app
        .get("postEvents")
        .emit("editedPost", { postId: _id, data: updatedPost });
      return res.status(200).json({
        data: updatedPost,
        log: "Post Edited succesfully",
        error: errorData.length !== 0 ? errorData : null,
      });
    }
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: _id, log: "Editing the post failed", error: err.message });
  }
}
async function deletePost(req, res) {
  const _id = req.params.postId;
  const postExists = req.post;
  const userId = req.user._id;
  try {
    if (!req.ownerAccess) {
      return res.status(403).json({
        data: null,
        log: "",
        error: "you are not allowed to perform this task",
      });
    } else {
      await Posts.findByIdAndDelete(_id);
      req.app
        .get("postEvents")
        .emit("deletedPost", { postId: _id, data: postExists });
      const userUpdate = await User.findByIdAndUpdate(
        userId,
        {
          $push: {
            activityLog: {
              logData: `you deleted Your  post ${postExists.title}`,
              time: new Date(),
            },
          },
        },
        { returnDocument: true },
      );
      req.app.get("postEvents").emit("updateLog", {
        userId,
        data: userUpdate.activityLog,
      });
      return res.status(200).json({
        data: postExists,
        log: "Post deleted succesfully",
        error: null,
      });
    }
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: _id, log: "Post Deletion Failed", error: err.message });
  }
}
async function fetchLogs(req, res) {
  const userId = req.user._id;
  try {
    const userLogs = await User.findById(userId, {
      _id: 0,
      activityLog: 1,
    });
    const sortedLogs = userLogs.activityLog.sort(
      (a, b) => new Date(b.time) - new Date(a.time),
    );
    return res.status(200).json({ data: sortedLogs, error: null });
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: null, error: "unable to  fetch the logs of the user" });
  }
}
module.exports = {
  commentPost,
  createPost,
  likePost,
  deletePost,
  editPost,
  fetchLogs,
};
