const { AdminDb } = require("../models/adminSchema");
const bcrypt = require("bcrypt");
const { User } = require("../models/userSchema");
const { Posts } = require("../models/PostSchema");
const jwt = require("jsonwebtoken");
async function adminSignUp(req, res) {
  const { password } = req.body;
  try {
    const adminDetails = await AdminDb.create({ password: password });
    return res
      .status(201)
      .json({ data: adminDetails, task: "admin was created", error: null });
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: null, task: "Admin signup failed", error: err.message });
  }
}
async function adminLogIn(req, res) {
  const { password } = req.body;
  try {
    const adminDetails = await AdminDb.findOne({ Role: "Admin" });
    if (!adminDetails) {
      return res.status(404).json({
        data: "",
        log: "Admin data Not Found",
        error: "Admin Data not found",
      });
    }
    const isMatched = await bcrypt.compare(password, adminDetails.password);
    if (isMatched) {
      const adminToken = jwt.sign(
        { role: "Admin" },
        process.env.ADMIN_JWT_SECRET,
        {
          expiresIn: "24h",
        },
      );
      res.cookie("adminToken", adminToken, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24,
      });
      res
        .status(200)
        .json({ data: null, task: "admin Logged In", error: null });
    } else {
      return res.status(403).json({
        data: null,
        log: "Admin attempt to login ",
        error: "Admin LogIn Error",
      });
    }
  } catch (err) {
    console.log(err.message);
    return res.status(403).json({
      data: null,
      task: " Unauthorized Admin logIn ",
      err: err.message,
    });
  }
}
async function fetchAdminData(req, res) {
  try {
    const userData = await User.find({}, { _id: 1, userName: 1 });
    const taskData = await Posts.find({}, { _id: 1, title: 1 });
    const userIds = userData.map((user) => user._id);
    const taskIds = taskData.map((user) => user._id);
    const updateAdmin = await AdminDb.findOneAndUpdate(
      { Role: req.admin },
      { usersData: userIds, tasksData: taskIds },
    );
    return res
      .status(200)
      .json({ data: updateAdmin, task: "Admin Data was updated", error: null });
  } catch (err) {
    console.group(err.message);
    return res.status(403).json({ error: err.message, task: "Auth FAILED" });
  }
}
async function adminLogout(req, res) {
  try {
    const token = req.cookies.auth;
    if (!token) {
      return res.status(400).json({
        data: null,
        log: "token was not found",
        error: "Token Missed unable to perform action",
      });
    } else {
      res.clearCookie("adminToken", { httpOnly: true, sameSite: "lax" });
      return res
        .status(200)
        .json({ data: null, log: "User Logged Out", error: null });
    }
  } catch (err) {
    console.log(err.message);
    return res
      .status(400)
      .json({ data: null, log: "LogOut Failed", error: err.message });
  }
}
module.exports = { adminSignUp, adminLogIn, fetchAdminData, adminLogout };
