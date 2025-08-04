import React, { useEffect, useState } from "react";
import "./PostUpdate.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PostUpdate = () => {
  const [posts, setPosts] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const fetchPosts = () => {
    axios
      .get("http://localhost:8080/api/posts/getAllPosts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setPosts(response.data);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    axios
      .delete(`http://localhost:8080/api/posts/deletePost/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setPosts(posts.filter((post) => post._id !== postId));
      })
      .catch((error) => {
        console.error("Failed to delete post:", error);
      });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 h-[80vh] flex flex-col">
      <h2 className="text-2xl font-semibold mb-4">All Posts</h2>

      <div className="scroll-area overflow-y-auto space-y-6 pr-2">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white border border-gray-300 rounded-lg shadow-md p-4 flex flex-col items-center"
          >
            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt="Post"
                className="w-full max-h-[300px] object-cover rounded-md mb-4"
              />
            )}

            <p className="text-center mb-2">
              <strong>Description:</strong> {post.description}
            </p>

            <div className="flex gap-20 text-sm text-gray-600 mb-4">
              <p>
                <strong>Posted Date:</strong> {post.date}
              </p>
              <p>
                <strong>Posted Time:</strong> {post.time}
              </p>
            </div>

            <div className="flex gap-4">
              <button
                className="border border-blue-500 text-blue-500 px-4 py-1 rounded hover:bg-blue-100 transition"
                onClick={() => navigate(`/admin/post/update/${post._id}`)}
              >
                Update
              </button>

              <button
                className="border border-red-500 text-red-500 px-4 py-1 rounded hover:bg-red-100 transition"
                onClick={() => handleDelete(post._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostUpdate;
