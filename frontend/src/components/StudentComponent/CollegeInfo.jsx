import React, { useEffect, useState } from "react";

const CollegeInfo = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "http://localhost:8080/api/teachers/getAllTeachers",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`, // Include token here
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unauthorized or failed request");
        }

        const data = await response.json();
        let DATA = data.data;
        console.log(DATA);
        setTeachers(DATA);
        console.log(teachers);
      } catch (err) {
        console.error("Failed to fetch teachers:", err);
        setError("Failed to load teacher data.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  if (loading) return <div>Loading teacher data...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div
      style={{
        padding: "20px",
        // fontFamily: "Arial",
        maxHeight: "90vh",
        overflowY: "scroll",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style>
        {`
      ::-webkit-scrollbar {
        display: none;
      }
    `}
      </style>

      <h2>Teacher Information</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {teachers.map((teacher) => (
          <div
            key={teacher._id}
            style={{
              display: "flex",
              gap: "20px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              background: "#f9f9f9",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)",
              width: "100%",
            }}
          >
            {/* Image Section */}
            <div
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src={`http://localhost:8080/uploads/${teacher.profileImage}`}
                alt="Profile"
                style={{
                  width: "130px",
                  height: "130px",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <h4 style={{ color: "#60A5FA" }}>{teacher.userId.fullName}</h4>
              <p>
                <strong>Email:</strong> {teacher.userId.email}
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

            {/* Second Info Section */}
            <div style={{ flex: 1 }}>
              <p>
                <strong>Department:</strong> {teacher.department}
              </p>
              <p>
                <strong>Gender:</strong> {teacher.gender}
              </p>
              <p>
                <strong>Address:</strong> {teacher.address}
              </p>
              <p>
                <strong>Status:</strong> {teacher.isTeacher}
              </p>
              <p>
                <strong>Subjects:</strong> {teacher.subjects.join(", ")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollegeInfo;
