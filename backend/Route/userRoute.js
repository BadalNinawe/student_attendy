const express = require("express");
const {
  signup,
  login,
  getAllUsers,
  logout,
  getLoggedUser,
} = require("../Controller/userController");
const verifyToken = require("../middleware/Auth");

// const { sign } = require("jsonwebtoken");
const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
router.get("/getAllUsers", verifyToken, getAllUsers);
router.post("/logout", verifyToken, logout);
// router.get("/getLoggedInfo", verifyToken, getLoggedUser);
module.exports = router;
