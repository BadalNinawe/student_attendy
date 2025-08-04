const express = require("express");
const upload = require("../middleware/upload");
const {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  getPostById,
} = require("../Controller/eventController");
const verifyToken = require("../middleware/Auth");
const router = express.Router();

router.post("/createPost", verifyToken, upload.single("image"), createPost);
router.get("/getAllPosts", verifyToken, getAllPosts);
router.put("/updatePost/:id", verifyToken, upload.single("image"), updatePost);
router.delete("/deletePost/:id", verifyToken, deletePost);
router.get("/getPostById/:id", verifyToken, getPostById);
module.exports = router;
