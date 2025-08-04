import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

const AdminProfile = () => {
  const [teacher, setTeacher] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "http://localhost:8080/api/teachers/getApprovedAdmins",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch teacher data");
        }

        const data = await response.json();
        setTeacher(data.data[0]);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, []);

  const handleUpdateClick = () => {
    navigate(`/admin/profile/update/${teacher?._id}`);
  };

  if (!teacher) {
    return <div className="p-6">Loading teacher data...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex flex-column justify-between items-start gap-6 flex-wrap">
        <div className="flex gap-90">
          <div className="left ml-26">
            {/* <img
              className="w-45 h-45 object-cover rounded-3xl shadow"
              src={teacher.profileImage || "https://via.placeholder.com/150"}
              alt="teacher_profile"
            /> */}

            <img
              className="w-45 h-45 object-cover rounded-3xl shadow"
              src={
                teacher.profileImage
                  ? `http://localhost:8080/uploads/${teacher.profileImage}`
                  : "https://via.placeholder.com/150"
              }
              alt="admin_profile"
            />
          </div>

          <div className="p-6 rounded-md flex flex-col justify-center items-center">
            <h4 className="text-base font-semibold mb-4 text-blue-700">
              Actions
            </h4>
            <div className="flex flex-col gap-3 w-full items-center">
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
              >
                Edit
              </Button>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex gap-100 mt-20">
          <div className="right ml-26 text-sm text-gray-800 space-y-2">
            <p>
              <strong>Name:</strong> {teacher?.userId?.fullName}
            </p>
            <p>
              <strong>Email:</strong> {teacher?.userId?.email}
            </p>
            <p>
              <strong>Department:</strong> {teacher.department}
            </p>
            <p>
              <strong>Phone:</strong> {teacher.phoneNumber}
            </p>
            <p>
              <strong>Qualification:</strong> {teacher.qualification}
            </p>
          </div>
          <div className="text-sm text-gray-800 space-y-2">
            <p>
              <strong>Experience:</strong> {teacher.experience} Years
            </p>
            <p>
              <strong>Specialist In:</strong>{" "}
              {teacher.subjects && teacher.subjects.length > 0
                ? teacher.subjects.join(", ")
                : "N/A"}
            </p>
            <p>
              <strong>Gender:</strong> {teacher.gender}
            </p>
            <p>
              <strong>Address:</strong> {teacher.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
