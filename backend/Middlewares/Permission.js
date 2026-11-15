const { Posts } = require("../models/PostSchema");
async function postAccess2(req, res, next) {
  const _id = req.params.postId;
  const userId = req.user._id;
  try {
    const post = await Posts.findById(_id);
    if (!post) {
      return res.status(404).json({
        data: _id,
        log: "Task Was not Found",
        error: "the task was not found",
      });
    } else {
      const isAccessible = post?.accessibleTo?.some(
        (item) => item._id.toString() === userId.toString(),
      );
      const isVisible = post?.visibleTo?.some(
        (item) => item._id.toString() === userId.toString(),
      );
      if (post.createdBy.toString() === userId.toString()) {
        req.userAccess = false;
        req.ownerAccess = true;
        req.post = post;
        return next();
      }
      if (
        isAccessible ||
        ((isVisible || post.visibility === "Everyone") &&
          post.accessibility === "Everyone")
      ) {
        req.ownerAccess = false;
        req.userAccess = true;
        req.post = post;
        return next();
      } else {
        return res.status(403).json({
          data: _id,
          log: `${userDetails.userName} can't access this task`,
          error: "you cant access the task due to the owner policy",
        });
      }
    }
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({
      data: _id,
      log: "Task access validation failed",
      error: "An unexpected server error occurred",
    });
  }
}

module.exports = { postAccess2 };
