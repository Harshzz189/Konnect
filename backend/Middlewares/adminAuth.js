const jwt = require("jsonwebtoken");
function adminAuth(req, res, next) {
  try {
    const adminToken = req.cookies.adminToken;
    if (!adminToken) {
      return res
        .status(403)
        .json({ data: "", log: "", error: "Admin Token was not Found" });
    } else {
      const verified = jwt.verify(adminToken, process.env.ADMIN_JWT_SECRET);
      req.admin = verified.role;
      next();
    }
  } catch (err) {
    console.log(err.message);
    return res.status(403).json({
      data: null,
      task: "Admin authentication Failed",
      error: err.message,
    });
  }
}
module.exports = { adminAuth };
