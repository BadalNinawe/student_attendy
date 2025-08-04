import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const FeedBack = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filterRole, setFilterRole] = useState("all");

  const fetchMessages = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get(
        "http://localhost:8080/api/conflict/getAllMessage",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setFeedbacks(res.data);
    } catch (err) {
      console.error(
        "Failed to fetch feedback:",
        err.response?.data || err.message
      );
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      try {
        await axios.delete(
          `http://localhost:8080/api/conflict/deleteMessage/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setFeedbacks((prev) => prev.filter((item) => item._id !== id));
      } catch (err) {
        console.error(
          "Failed to delete feedback:",
          err.response?.data || err.message
        );
        toast.error("Failed to delete feedback.");
      }
    }
  };

  const filteredFeedbacks =
    filterRole === "all"
      ? feedbacks
      : feedbacks.filter(
          (fb) => fb.role?.toLowerCase() === filterRole.toLowerCase()
        );

  return (
    <div
      className="p-6"
      style={{
        maxHeight: "90vh",
        overflowY: "scroll",
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE/Edge
      }}
    >
      <style>
        {`
          /* Hide scrollbar for Chrome, Safari and Edge */
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
      <h2 className="text-xl font-semibold mb-4">All Feedback</h2>

      {/* Role filter dropdown */}
      <div className="mb-4">
        <label htmlFor="roleFilter" className="mr-2 font-medium">
          Filter by Role:
        </label>
        <select
          id="roleFilter"
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          <option value="all">All</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
      </div>

      {filteredFeedbacks.length === 0 ? (
        <p>No feedback available.</p>
      ) : (
        <div className="space-y-6">
          {filteredFeedbacks.map((item) => (
            <div
              key={item._id}
              className="border border-gray-300 rounded-md p-4 shadow-md bg-white relative pb-12"
            >
              <p className="text-gray-800 mb-8">{item.message}</p>

              {/* Bottom info */}
              <div className="flex justify-between text-sm text-gray-500 absolute bottom-2 left-4 right-4">
                <span>
                  Posted: {new Date(item.createdAt).toLocaleDateString()}
                </span>
                <span>By: {item.email}</span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(item._id)}
                className="absolute top-2 right-2 btn btn-outline-danger"
              >
                🗑 Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedBack;
