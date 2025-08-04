const jwt = require("jsonwebtoken");
const { tokenBlacklist } = require("./tokenBlockList");

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });
  if (tokenBlacklist.has(token)) {
    return res.status(403).json({ message: "token has been blocklisted" });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
};
module.exports = verifyToken;
