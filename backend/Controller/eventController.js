const express = require("express");
const postEvent = require("../Model/eventModel");
const upload = require("../middleware/upload");

const createPost = async (req, res) => {
  try {
    const { description } = req.body;
    const imageUrl = req.file ? req.file.path : null;

    if (!description || !imageUrl) {
      return res
        .status(400)
        .json({ message: "Image and description required" });
    }

    const newPost = new postEvent({ description, imageUrl });
    await newPost.save();

    res.status(201).json({
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const getAllPosts = async (req, res) => {
  try {
    const posts = await postEvent.find().sort({ date: -1, time: -1 });
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const formattedPosts = posts.map((post) => ({
      _id: post._id,
      description: post.description,
      date: post.date,
      time: post.time,
      imageUrl: `${baseUrl}/${post.imageUrl}`, //
    }));
    res.status(200).json(formattedPosts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { description } = req.body;

    const now = new Date();
    const currentDate = now.toISOString().split("T")[0];
    const currentTime = now.toTimeString().split(" ")[0];

    let updatedData = {
      description,
      date: currentDate,
      time: currentTime,
    };

    if (req.file) {
      updatedData.imageUrl = req.file.path;
    }

    const updatedPost = await postEvent.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await postEvent.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json(post);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching post", error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await postEvent.findByIdAndDelete(id);
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  getPostById,
};
