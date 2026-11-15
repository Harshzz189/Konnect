const Mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userschema = new Mongoose.Schema({
  email: { type: String, unique: [true, "The Email is Existed"] },
  userName: {
    type: String,
    unique: [true, "The UserName is already existed"],
    minLength: [6, "The userName shouuld be a Minimum of 6 Characters length "],
  },
  password: {
    type: String,
    require: [true, "Password is Needed To sign In"],
    minLength: [6, "The Length Must be of minimum 6 characters "],
  },
  activityLog: [
    {
      logData: { type: String },
      time: { type: String },
    },
  ],
});
userschema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
});
const User = Mongoose.model("UserData", userschema, "userData");

module.exports = { User };
