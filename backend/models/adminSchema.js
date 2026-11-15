const Mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const adminSchema = new Mongoose.Schema({
  password: { type: String, required: [true, "Enter the Admin Password"] },
  Role: { type: String, default: "Admin" },
  usersData: [{ type: Mongoose.Schema.Types.ObjectId, ref: "UserData" }],
  tasksData: [{ type: Mongoose.Schema.Types.ObjectId, ref: "TaskData" }],
});
adminSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
});
const AdminDb = Mongoose.model("Admin", adminSchema, "admin");

module.exports = { AdminDb };
