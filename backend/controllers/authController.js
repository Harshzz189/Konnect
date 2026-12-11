const { User } = require("../models/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
function getMongoErrors(error) {
  if (error.name === "ValidationError") {
    return Object.values(error.errors).map((err) => err.message);
  }

  return [error.message];
}
async function signUp(req, res) {
  const { email, userName, password } = req.body;
  try {
    const existedUserName = await User.findOne({
      userName: userName.toLowerCase(),
    });
    if (existedUserName) {
      return res.status(400).json({
        data: null,
        log: "user Creation failed due to existed UserName",
        error: "Try New User Name",
      });
    } else {
      const userData = await User.create({ email, userName, password });
      const token = jwt.sign(
        { userName: userData.userName, _id: userData._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "24h",
        },
      );
      res.cookie("auth", token, {
        httpOnly: true,
        sameSite: "none",
        secure: true,
        maxAge: 1000 * 60 * 60 * 24,
      });
      res
        .status(201)
        .json({ data: userData, log: "creation Completed", error: null });
    }
  } catch (err) {
    res.status(400).json({
      data: null,
      log: "creation failed",
      error: getMongoErrors(err) || err.message,
    });
  }
}
async function login(req, res) {
  const { email, password } = req.body;
  try {
    const isExisted = await User.findOne({ email });
    if (!isExisted) {
      return res.status(400).json({
        data: null,
        log: "Log-In Failed",
        error: "Email Id Not found",
      });
    } else {
      const isMatched = await bcrypt.compare(password, isExisted.password);
      if (!isMatched) {
        return res.status(400).json({
          data: null,
          log: "loginFailed",
          error: "Incorrect Password",
        });
      } else {
        const token = jwt.sign(
          { userName: isExisted.userName, _id: isExisted._id },
          process.env.JWT_SECRET,
          {
            expiresIn: "24h",
          },
        );
        res.cookie("auth", token, {
          httpOnly: true,
          sameSite: "none",
          secure: true,
          maxAge: 1000 * 60 * 60 * 24,
        });
        return res
          .status(200)
          .json({ data: isExisted, log: "Login SuccessFull", error: null });
      }
    }
  } catch (err) {}
}
async function isAuthorised(req, res) {
  try {
    res
      .status(200)
      .json({ data: req.user, log: "Auth Completed ", error: null });
  } catch (err) {
    res.status(403).json({
      data: null,
      log: "Auth Failed for the Access",
      error: err.message,
    });
  }
}
async function logOut(req, res) {
  try {
    const token = req.cookies.auth;
    if (!token) {
      return res.status(400).json({
        data: null,
        log: "token was not found",
        error: "Missing Token unable to perform action",
      });
    } else {
      res.clearCookie("auth", {
        httpOnly: true,
        sameSite: "none",
        secure: true,
      });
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

module.exports = { login, signUp, isAuthorised, logOut };
