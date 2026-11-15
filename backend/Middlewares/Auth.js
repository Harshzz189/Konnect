const jwt = require("jsonwebtoken");
function Auth(req, res, next) {
  try {
    const verified = jwt.verify(req.cookies.auth, process.env.JWT_SECRET);
    req.user = {
      userName: verified.userName,
      _id: verified._id,
    };
    next();
  } catch (err) {
    return res
      .status(403)
      .json({ data: null, task: "Unathuorized Action", error: err.message });
  }
}
module.exports = { Auth };
