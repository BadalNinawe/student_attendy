const express = require("express");
const verifyToken = require("../middleware/Auth");
const {
  markAttendance,
  getAllAttendance,
} = require("../Controller/attendyController");
const router = express.Router();
router.post("/mark", verifyToken, markAttendance);
router.get("/getAllAttendece", verifyToken, getAllAttendance);
module.exports = router;
