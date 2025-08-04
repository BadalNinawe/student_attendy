import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

const ProfileTeacher = () => {
  const [teacher, setTeacher] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user"));

        if (!token || !user) return;

        const response = await fetch(
          "http://localhost:8080/api/teachers/getAllTeachers",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const result = await response.json();
        if (result.success) {
          const currentTeacher = result.data.find(
            (t) => t.userId?._id === user._id
          );

          setTeacher(
            currentTeacher || {
              userId: {
                fullName: "Unknown",
                email: "Unknown",
              },
              department: "Unknown",
              phoneNumber: "Unknown",
              qualification: "Unknown",
              experience: "Unknown",
              subjects: [],
              gender: "Unknown",
              address: "Unknown",
              profileImage: "",
              _id: null,
            }
          );
        }
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, []);

  const handleUpdateClick = () => {
    if (teacher?._id) {
      navigate(`/teacher/profile/update/${teacher._id}`);
    }
  };

  if (!teacher) return <div className="p-6">Loading teacher data...</div>;

  return (
    <div className="p-6 space-y-8">
      <div className="flex ml-15 gap-100 flex-col sm:flex-row items-center justify-start gap-6">
        <img
          className="w-44 h-44 object-cover rounded-3xl shadow"
          src={
            teacher.profileImage
              ? `http://localhost:8080/uploads/${teacher.profileImage}`
              : "https://via.placeholder.com/150"
          }
          alt="teacher_profile"
        />

        <div className="p-4 rounded-md text-center sm:text-left">
          <h4 className="text-base font-semibold mb-4 text-blue-700">
            Actions
          </h4>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            size="small"
            onClick={handleUpdateClick}
            sx={{
              borderColor: "green",
              color: "green",
              width: 120,
              height: 36,
              "&:hover": {
                borderColor: "darkgreen",
                backgroundColor: "rgba(0, 128, 0, 0.1)",
              },
            }}
            disabled={!teacher._id}
          >
            Edit
          </Button>
        </div>
      </div>

      {/* Row 2: Profile Information */}
      <div className="flex flex-col md:flex-row gap-12 text-sm text-gray-800">
        <div className="  space-y-2  gap-100 ml-15 ">
          <p>
            <strong>Name:</strong> {teacher.userId?.fullName || "Unknown"}
          </p>
          <p>
            <strong>Email:</strong> {teacher.userId?.email || "Unknown"}
          </p>
          <p>
            <strong>Department:</strong> {teacher.department || "Unknown"}
          </p>
          <p>
            <strong>Phone:</strong> {teacher.phoneNumber || "Unknown"}
          </p>
          <p>
            <strong>Qualification:</strong> {teacher.qualification || "Unknown"}
          </p>
        </div>

        <div className="space-y-10   ml-100">
          <p>
            <strong>Experience:</strong>{" "}
            {teacher.experience ? `${teacher.experience} Years` : "Unknown"}
          </p>
          <p>
            <strong>Specialist In:</strong>{" "}
            {Array.isArray(teacher.subjects) && teacher.subjects.length > 0
              ? teacher.subjects.join(", ")
              : "N/A"}
          </p>
          <p>
            <strong>Gender:</strong> {teacher.gender || "Unknown"}
          </p>
          <p>
            <strong>Address:</strong> {teacher.address || "Unknown"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileTeacher;
