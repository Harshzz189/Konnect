const Mongoose = require("mongoose");
const notificationSchema = new Mongoose.Schema({
  data: { type: String, required: [true, "Notification data is required"] },
  postId: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "posts",
    required: [true, "Notification data is required"],
  },
  usersId: [
    {
      type: Mongoose.Schema.Types.ObjectId,
      ref: "userData",
      required: [true, "Notification data is required"],
    },
  ],
  time: { type: String, required: [true, "Notification data is required"] },
});

const Notification = Mongoose.model("notifications", notificationSchema);

module.exports = { Notification };
