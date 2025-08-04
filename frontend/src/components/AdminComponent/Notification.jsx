import React, { useEffect, useState } from "react";
import axios from "axios";

const Notification = () => {
  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPendingTeachers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/teachers/getPendingTeachers",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPendingTeachers(res.data.data);
        console.log(res.data.data.length);
      } catch (err) {
        console.error("Error fetching pending teachers:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingTeachers();
  }, [token]);

  const handleAction = async (id, action) => {
    const url =
      action === "approved"
        ? `http://localhost:8080/api/teachers/approveTeacher/${id}`
        : `http://localhost:8080/api/teachers/rejectTeacher/${id}`;

    try {
      await axios.post(
        url,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPendingTeachers((prev) =>
        prev.map((t) => (t._id === id ? { ...t, isTeacher: action } : t))
      );
    } catch (error) {
      console.error("Action failed:", error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div
      className="p-3"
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
      <h2>Pending Teachers</h2>
      {pendingTeachers.length === 0 ? (
        <p>No pending teachers found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {pendingTeachers.map((teacher) => (
            <li
              key={teacher._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "5px",
              }}
            >
              <div className="flex flex-row justify-between">
                <div className="w-1/3">
                  <p>
                    <strong>Name:</strong> {teacher.userId?.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {teacher.userId?.email}
                  </p>
                  <p>
                    <strong>Role:</strong> {teacher.userId?.role}
                  </p>
                  <p>
                    <strong>Department:</strong> {teacher.department}
                  </p>
                </div>

                <div className="w-1/3">
                  <p>
                    <strong>ProfessionalIn:</strong>{" "}
                    {teacher.subjects.join(", ")}
                  </p>
                  <p>
                    <strong>Phone:</strong> {teacher.phoneNumber}
                  </p>
                  <p>
                    <strong>Qualification:</strong> {teacher.qualification}
                  </p>
                  <p>
                    <strong>Experience:</strong> {teacher.experience} years
                  </p>
                </div>

                <div className="w-1/3">
                  <p>
                    <strong>Status:</strong> {teacher.isTeacher}
                  </p>

                  <button
                    disabled={teacher.isTeacher === "approved"}
                    style={{
                      marginRight: "10px",
                      padding: "8px 12px",
                      border: "1px solid green",
                      backgroundColor:
                        teacher.isTeacher === "approved" ? "#e0f7e9" : "white",
                      color: "green",
                      borderRadius: "4px",
                      cursor:
                        teacher.isTeacher === "approved"
                          ? "not-allowed"
                          : "pointer",
                    }}
                    onClick={() => handleAction(teacher._id, "approved")}
                  >
                    Approve
                  </button>

                  <button
                    disabled={teacher.isTeacher === "rejected"}
                    style={{
                      padding: "8px 12px",
                      border: "1px solid red",
                      backgroundColor:
                        teacher.isTeacher === "rejected" ? "#fbe9e9" : "white",
                      color: "red",
                      borderRadius: "4px",
                      cursor:
                        teacher.isTeacher === "rejected"
                          ? "not-allowed"
                          : "pointer",
                    }}
                    onClick={() => handleAction(teacher._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notification;
