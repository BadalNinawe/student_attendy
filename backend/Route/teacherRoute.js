const express = require("express");
const router = express.Router();

const {
  createTeacher,
  updateTeacher,
  getAdminData,
  getTeacherData,
  deleteData,
  deleteTeacher,
  getPendingTeachers,
  getApprovedAdmins,
  approveTeacher,
  rejectTeacher,
  getAllTeachers,
} = require("../Controller/teacherController");
const verifyToken = require("../middleware/Auth");
const upload = require("../middleware/upload");

router.post(
  "/createTeacher",
  upload.single("profile"),
  verifyToken,
  createTeacher
);
router.put(
  "/updateTeacher/:id",
  verifyToken,
  upload.single("profile"),
  updateTeacher
);
router.get("/getAdminData/approved", verifyToken, getAdminData);

router.get("/getTeacherData", verifyToken, getTeacherData);
router.delete("/deleteTeacher/:id", verifyToken, deleteTeacher);
router.get("/getPendingTeachers", verifyToken, getPendingTeachers);
router.get("/getApprovedAdmins", verifyToken, getApprovedAdmins);

router.post("/approveTeacher/:id", verifyToken, approveTeacher);
router.post("/rejectTeacher/:id", verifyToken, rejectTeacher);

router.get("/getAllTeachers", verifyToken, getAllTeachers);
module.exports = router;
