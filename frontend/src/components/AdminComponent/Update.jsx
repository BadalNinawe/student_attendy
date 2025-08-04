import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { toast } from "react-toastify";

const Update = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState("");

  useEffect(() => {
    if (!postId) return;

    axios
      .get(`http://localhost:8080/api/posts/getPostById/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const fixedUrl = `http://localhost:8080/${res.data.imageUrl.replace(
          /\\/g,
          "/"
        )}`;
        setDescription(res.data.description || "");
        setCurrentImageUrl(fixedUrl);
      })
      .catch(console.error);
  }, [postId, token]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("description", description);
    if (image) formData.append("image", image);

    axios
      .put(`http://localhost:8080/api/posts/updatePost/${postId}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then(() => {
        toast.success("Post updated successfully!");
        navigate("/admin/post-update");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to update post.");
      });
  };

  return (
    <div
      className="container mt-5 p-4 border rounded shadow-sm overflow-hidden"
      style={{ maxWidth: "500px" }}
    >
      <h4 className="mb-4">Update Post</h4>

      <TextField
        label="Description"
        variant="outlined"
        fullWidth
        multiline
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="mb-3"
      />

      <div className="mb-3">
        <label htmlFor="imageUpload" className="form-label">
          Upload Image
        </label>
        <input
          type="file"
          id="imageUpload"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="form-control"
        />
      </div>

      {currentImageUrl && (
        <div className="mb-3">
          <p className="text-sm text-gray-500">Current Image:</p>
          <img
            src={currentImageUrl}
            alt="Current"
            className="rounded object-contain"
            style={{ maxWidth: "200px", maxHeight: "150px", width: "100%" }}
          />
        </div>
      )}

      <div className="d-flex justify-content-between">
        <Button variant="outlined" color="primary" onClick={handleSubmit}>
          Update
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default Update;
