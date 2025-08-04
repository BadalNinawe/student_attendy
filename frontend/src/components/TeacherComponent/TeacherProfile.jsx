import React, { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const TeacherProfile = () => {
  const [teacher, setTeacher] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "http://localhost:8080/api/teachers/getTeacherData",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);

        if (!response.ok) {
          throw new Error(`Failed to fetch teacher data: ${response.status}`);
        }

        const data = await response.json();
        setTeacher(data);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      }
    };

    fetchTeacherData();
  }, []);

  const handleUpdateClick = () => {
    navigate(`/teacher/profile/update/${teacher.teacherId}`);
  };
  // const deleteButton = async () => {
  //   try {
  //     const token = localStorage.getItem("token");

  //     const response = await fetch(
  //       `http://localhost:8080/api/teachers/deleteTeacher/${teacher.teacherId}`,
  //       {
  //         method: "DELETE",
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );

  //     if (!response.ok) {
  //       throw new Error(`Delete failed: ${response.status}`);
  //     }

  //     const result = await response.json();
  //     toast.success(result.message || "Teacher deleted successfully");

  //     // Optional: navigate away or refresh page
  //     // navigate("/somepage");  // if using react-router
  //   } catch (error) {
  //     console.error("Delete error:", error);
  //     toast.error("Failed to delete teacher");
  //   }
  // };

  return (
    <div className="p-6">
      <div className="flex flex-column justify-between items-start gap-6 flex-wrap">
        <div className="flex gap-100">
          <div className="left ml-26">
            <img
              className="w-45 h-45 object-cover rounded-3xl shadow"
              src="https://via.placeholder.com/150"
              alt="teacher_profile"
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

              {/* <Button
                variant="outlined"
                startIcon={<DeleteIcon />}
                // onClick={deleteButton}
                size="small"
                sx={{
                  borderColor: "red",
                  color: "red",
                  width: 120,
                  height: 36,
                  "&:hover": {
                    borderColor: "darkred",
                    backgroundColor: "rgba(255, 0, 0, 0.1)",
                  },
                }}
              >
                Delete
              </Button> */}
            </div>
          </div>
        </div>

        <div className="flex gap-100 mt-20">
          <div className="right ml-26 text-sm text-gray-800 space-y-2">
            <p>
              <strong>Name:</strong> {teacher?.fullName || "Unknown"}
            </p>
            <p>
              <strong>Email:</strong>
              {teacher?.email || "Unknown"}
            </p>
            <p>
              <strong>Department:</strong> {teacher?.department || "Unknown"}
            </p>
            <p>
              <strong>Phone:</strong>
              {teacher?.phoneNumber || "Unknown"}
            </p>
            <p>
              <strong>Qualification:</strong>{" "}
              {teacher?.qualification || "Unknown"}
            </p>
          </div>

          <div>
            <p>
              <strong>Experience:</strong>
              {teacher?.experience ?? "Unknown"} Years
            </p>
            <p>
              <strong>Specialist In:</strong>{" "}
              {teacher?.subjects?.length > 0 ? (
                teacher.subjects.map((subject, idx) => (
                  <span key={subject}>
                    <br />
                    {idx + 1}. {subject}
                  </span>
                ))
              ) : (
                <span>Unknown</span>
              )}
            </p>
            <p>
              <strong>Gender:</strong>
              {teacher?.gender || "Unknown"}
            </p>
            <p>
              <strong>Address:</strong> {teacher?.address || "Unknown"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
