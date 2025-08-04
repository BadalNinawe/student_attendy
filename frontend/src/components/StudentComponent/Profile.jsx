import React, { useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(student);
  const userId = user?._id;
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        const token = localStorage.getItem("token");

        if (!user || !token) return;

        const res = await axios.get(
          "http://localhost:8080/api/students/getAllStudents",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const allStudents = res.data;
        console.log(allStudents);
        const myStudent = allStudents.find((s) => s.userId?._id === user._id);

        if (myStudent) {
          setStudent(myStudent);
        } else {
          setStudent({ notFound: true });
        }
      } catch (err) {
        console.error("Error loading student data:", err);
        setStudent({ notFound: true });
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  if (loading) return <div className="p-6">Loading profile…</div>;

  return (
    <>
      <div className="flex justify-between items-start gap-6 p-6">
        <div className="left">
          <img
            className="w-45 h-45 object-cover rounded-3xl shadow"
            src={
              student.profileImage
                ? `http://localhost:8080/uploads/${student.profileImage}`
                : "https://via.placeholder.com/150"
            }
            alt="student_profile"
          />
        </div>

        <div className="right text-sm text-gray-800 space-y-2">
          <p>
            <strong>Name:</strong> {student.userId?.fullName || "Unknown"}
          </p>
          <p>
            <strong>Email:</strong> {student.userId?.email || "Unknown"}
          </p>
          <p>
            <strong>Branch:</strong> {student.branch || "Unknown"}
          </p>
          <p>
            <strong>Caste:</strong> {student.caste || "Unknown"}
          </p>
          <p>
            <strong>Phone:</strong> {student.phoneNumber || "Unknown"}
          </p>
          <p>
            <strong>Subjects:</strong>{" "}
            {(student.subject || []).join(", ") || "None"}
          </p>
        </div>

        <div className="p-6 rounded-md flex flex-col justify-center items-center">
          <h4 className="text-base font-semibold mb-4 text-blue-700">
            Actions
          </h4>

          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            size="small"
            sx={{ borderColor: "green", color: "green", width: 120 }}
            onClick={() => navigate(`/student/profile/createStudent`)}
          >
            Create
          </Button>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            size="small"
            sx={{ borderColor: "green", color: "green", width: 120, mt: 2 }}
            onClick={() => navigate(`/student/profile/update/${student._id}`)}
          >
            Edit
          </Button>
        </div>
      </div>

      {student.parent && (
        <div className="flex flex-col md:flex-row gap-6 p-6 text-sm">
          <div className="bg-white shadow-md p-4 rounded-md w-full md:w-1/2">
            <h4 className="text-base font-semibold mb-2 text-blue-700">
              Father Details
            </h4>
            <p>
              <strong>Name:</strong> {student.parent.fatherName}
            </p>
            <p>
              <strong>Phone:</strong> {student.parent.fatherPhone}
            </p>
            <p>
              <strong>Email:</strong> {student.parent.fatherEmail}
            </p>
            <p>
              <strong>Education:</strong> {student.parent.fatherEducation}
            </p>
            <p>
              <strong>Occupation:</strong> {student.parent.fatherOccupation}
            </p>
          </div>

          <div className="bg-white shadow-md p-4 rounded-md w-full md:w-1/2">
            <h4 className="text-base font-semibold mb-2 text-blue-700">
              Mother Details
            </h4>
            <p>
              <strong>Name:</strong> {student.parent.motherName}
            </p>
            <p>
              <strong>Phone:</strong> {student.parent.motherPhone}
            </p>
            <p>
              <strong>Email:</strong> {student.parent.motherEmail}
            </p>
            <p>
              <strong>Education:</strong> {student.parent.motherEducation}
            </p>
            <p>
              <strong>Occupation:</strong> {student.parent.motherOccupation}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;
