import React, { useState, useEffect } from "react";
import { TextField, Button, MenuItem } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./Admin.css";

const UpdateAdmin = () => {
  const navigate = useNavigate();
  const { id: teacherId } = useParams();

  const [teacherData, setTeacherData] = useState({
    address: "",
    department: "",
    experience: "",
    gender: "",
    phoneNumber: "",
    qualification: "",
    subjects: [],
  });

  const [profileImageFile, setProfileImageFile] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost:8080/api/teachers/getAdminData/approved",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const teacher = res.data.find((t) => t._id === teacherId);

        if (!teacher) {
          toast.error("Admin not found.");
          return navigate("/admin/profile");
        }

        setTeacherData({
          address: teacher.address || "",
          department: teacher.department || "",
          experience: teacher.experience || "",
          gender: teacher.gender || "",
          phoneNumber: teacher.phoneNumber || "",
          qualification: teacher.qualification || "",
          subjects: teacher.subjects || [],
        });

        if (teacher.profileImage) {
          setProfileImagePreview(
            `http://localhost:8080/uploads/${teacher.profileImage}`
          );
        }
      } catch (err) {
        console.error("Error fetching admin data:", err);
        toast.error("Failed to load admin data.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [teacherId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeacherData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubjectsChange = (e) => {
    const subjectsArray = e.target.value.split(",").map((s) => s.trim());
    setTeacherData((prev) => ({ ...prev, subjects: subjectsArray }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImageFile(file);
      setProfileImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      Object.entries(teacherData).forEach(([key, value]) => {
        if (key === "subjects") {
          formData.append(key, value.join(","));
        } else {
          formData.append(key, value);
        }
      });

      if (profileImageFile) {
        formData.append("profile", profileImageFile);
      }

      await axios.put(
        `http://localhost:8080/api/teachers/updateTeacher/${teacherId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Admin profile updated successfully!");
      navigate("/admin/profile");
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Error updating admin.");
    }
  };

  if (loading) {
    return <div className="p-6">Loading admin info...</div>;
  }

  return (
    <div className="flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md overflow-y-auto max-h-[540px] custom-scrollbar">
        <h3 className="text-2xl font-semibold text-center mb-6">
          Update Admin Profile
        </h3>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          encType="multipart/form-data"
        >
          {profileImagePreview && (
            <div className="mb-4 flex justify-center">
              <img
                src={profileImagePreview}
                alt="Profile Preview"
                className="w-32 h-32 rounded-full object-cover"
              />
            </div>
          )}

          <div className="mb-6">
            <label
              htmlFor="profileImage"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Upload Profile Image
            </label>
            <input
              type="file"
              id="profileImage"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-700 
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-600 file:text-white
                hover:file:bg-blue-700 transition"
            />
          </div>

          <TextField
            fullWidth
            label="Address"
            name="address"
            value={teacherData.address}
            onChange={handleChange}
          />
          <br />
          <br />
          <TextField
            fullWidth
            label="Department"
            name="department"
            value={teacherData.department}
            onChange={handleChange}
          />
          <br />
          <br />
          <TextField
            fullWidth
            type="number"
            label="Experience (years)"
            name="experience"
            value={teacherData.experience}
            onChange={handleChange}
          />
          <br />
          <br />
          <TextField
            fullWidth
            select
            label="Gender"
            name="gender"
            value={teacherData.gender}
            onChange={handleChange}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
          <br />
          <br />
          <TextField
            fullWidth
            label="Phone Number"
            name="phoneNumber"
            value={teacherData.phoneNumber}
            onChange={handleChange}
          />
          <br />
          <br />
          <TextField
            fullWidth
            label="Qualification"
            name="qualification"
            value={teacherData.qualification}
            onChange={handleChange}
          />
          <br />
          <br />
          <TextField
            fullWidth
            label="Subjects (comma-separated)"
            name="subjects"
            value={teacherData.subjects.join(", ")}
            onChange={handleSubjectsChange}
          />

          <div className="text-center">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 2, px: 4, py: 1.5 }}
            >
              Update Admin
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateAdmin;
