import React, { useEffect, useState } from "react";
import axios from "axios";

const GetPendingData = () => {
  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token"); // or sessionStorage.getItem("token")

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
      } catch (err) {
        console.error("Error fetching pending teachers:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingTeachers();
  }, [token]);

  const handleAction = async (id, action) => {
    try {
      await axios.put(
        `http://localhost:8080/api/teachers/updateStatus/${id}`,
        { isTeacher: action },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // Remove the updated teacher from the list
      setPendingTeachers((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Action failed:", error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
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
              <p>
                <strong>Department:</strong> {teacher.department}
              </p>
              <p>
                <strong>Phone:</strong> {teacher.phoneNumber}
              </p>
              <p>
                <strong>Qualification:</strong> {teacher.qualification}
              </p>
              <p>
                <strong>Status:</strong> {teacher.isTeacher}
              </p>

              <button
                style={{
                  marginRight: "10px",
                  padding: "8px 12px",
                  border: "1px solid green",
                  backgroundColor: "white",
                  color: "green",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
                onClick={() => handleAction(teacher._id, "approved")}
              >
                Approve
              </button>

              <button
                style={{
                  padding: "8px 12px",
                  border: "1px solid red",
                  backgroundColor: "white",
                  color: "red",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
                onClick={() => handleAction(teacher._id, "rejected")}
              >
                Reject
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GetPendingData;
