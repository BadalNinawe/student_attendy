import React, { useEffect, useState } from "react";
import axios from "axios";
import "./EventSlot.css";
const EventSlot = () => {
  const [posts, setPosts] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/posts/getAllPosts",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    fetchPosts();
  }, [token]);

  return (
    <div className="max-w-4xl mx-auto p-4 h-[80vh] scroll-area">
      <h2 className="text-2xl font-semibold mb-6 text-center">All Posts</h2>

      <div className="space-y-6">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white border border-gray-200 rounded-md shadow-md p-4"
          >
            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt="Post"
                className="w-full max-h-[300px] object-cover rounded mb-4"
              />
            )}

            <p className="mb-2">
              <strong>Description:</strong> {post.description}
            </p>

            <div className="text-sm text-gray-600">
              <p>
                <strong>Posted Date:</strong> {post.date}
              </p>
              <p>
                <strong>Posted Time:</strong> {post.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventSlot;
