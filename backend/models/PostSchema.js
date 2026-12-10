const Mongoose = require("mongoose");

const postSchema = new Mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is Needed"] },
    description: { type: String, required: [true, "Description Is Needed"] },
    createdBy: {
      type: Mongoose.Schema.Types.ObjectId,
      ref: "UserData",
      required: true,
    },
    privacy: { type: String, enum: ["Public", "Private"], default: "Public" },
    likes: {
      count: { type: Number, default: 0 },
      usersId: [{ type: Mongoose.Schema.Types.ObjectId, ref: "UserData" }],
    },
    comments: [
      {
        comment: { type: String },
        userName: { type: String },
        userId: { type: Mongoose.Schema.ObjectId, ref: "UserData" },
        time: { type: String },
      },
    ],
    visibility: {
      type: String,
      enum: ["Owner", "Restricted", "Everyone"],
      default: "Everyone",
    },
    visibleTo: [
      {
        userId: { type: Mongoose.Schema.Types.ObjectId, ref: "UserData" },
        userName: { type: String },
      },
    ],
    accessibility: {
      type: String,
      enum: ["Everyone", "Owner", "Restricted"],
      default: "Owner",
    },
    accessibleTo: [
      {
        userId: { type: Mongoose.Schema.Types.ObjectId, ref: "UserData" },
        userName: { type: String },
      },
    ],
    userName: { type: String },
  },
  { timestamps: true },
);
const Posts = Mongoose.model("posts", postSchema);

module.exports = { Posts };
