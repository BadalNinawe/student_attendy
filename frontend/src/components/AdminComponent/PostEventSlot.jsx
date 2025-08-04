import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const PostEventSlot = () => {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  const handleSubmit = async () => {
    if (!description || !image) {
      toast.error("Please provide both description and image.");
      return;
    }

    const formData = new FormData();
    formData.append("description", description);
    formData.append("image", image);

    try {
      const res = await axios.post(
        "http://localhost:8080/api/posts/createPost",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Post created Successfully!");
      console.log(res.data);
      setDescription("");
      setImage("");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div
      className="container mt-5 p-4 border rounded shadow-sm"
      style={{ maxWidth: "500px" }}
    >
      <h4 className="mb-4">Create Post</h4>

      <TextField
        label="Description"
        variant="outlined"
        fullWidth
        className="mb-3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="mb-3">
        <label htmlFor="imageUpload" className="form-label">
          Upload Image
        </label>
        <input
          type="file"
          className="form-control"
          id="imageUpload"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </div>

      <div className="d-flex justify-content-between">
        <Button variant="outlined" color="primary" onClick={handleSubmit}>
          Create
        </Button>
      </div>
    </div>
  );
};

export default PostEventSlot;
