const express = require("express");
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
} = require("../Controller/studentController");
const verifyToken = require("../middleware/Auth");
const upload = require("../middleware/upload");
const router = express.Router();
router.post(
  "/createstudent",
  verifyToken,
  upload.single("profile"),
  createStudent
);
router.put(
  "/updatestudent/:id",
  upload.single("profile"),
  verifyToken,
  updateStudent
);
router.get("/getAllStudents", verifyToken, getAllStudents);
router.get("/getStudentById", verifyToken, getStudentById);
// router.delete("/deleteStudent/:id", verifyToken, deleteStudent);
module.exports = router;
