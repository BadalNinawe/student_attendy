const { verify } = require("jsonwebtoken");
const {
  postSchedule,
  getScheduleByDay,
  updateById,
  deleteById,
  getAllSchedule,
  getScheduleByDate,
} = require("../Controller/subjectController");
const verifyToken = require("../middleware/Auth");

const express = require("express");
const router = express.Router();

router.post("/postSchedule", verifyToken, postSchedule);
router.get("/getAllSchedule", verifyToken, getAllSchedule);
router.get("/getScheduleByDate/:date", verifyToken, getScheduleByDate);
router.put("/updateScheduleById/:id", verifyToken, updateById);
router.delete("/deleteScheduleById/:id", verifyToken, deleteById);
module.exports = router;
