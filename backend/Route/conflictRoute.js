const express = require("express");
const verifyToken = require("../middleware/Auth");
const {
  postConflict,
  getAllConflicts,
  deleteConflicts,
} = require("../Controller/conflictController");

const router = express.Router();

router.post("/postMessage", verifyToken, postConflict);
router.get("/getAllMessage", verifyToken, getAllConflicts);
router.delete("/deleteMessage/:id", verifyToken, deleteConflicts);

module.exports = router;
