import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ApplyTeacher = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phoneNumber: "",
    qualification: "",
    experience: "",
    department: "",
    subjects: "",
    gender: "",
    address: "",
  });

  const [profileImage, setProfileImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const data = new FormData();
      data.append("phoneNumber", formData.phoneNumber);
      data.append("qualification", formData.qualification);
      data.append("experience", formData.experience);
      data.append("department", formData.department);
      data.append("gender", formData.gender);
      data.append("address", formData.address);

      const subjectsArray = formData.subjects
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s);
      subjectsArray.forEach((subject) => data.append("subjects", subject));

      if (profileImage) {
        data.append("profile", profileImage);
      }

      const response = await fetch(
        "http://localhost:8080/api/teachers/createTeacher",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create teacher");
      }

      toast.success("Teacher created successfully");
      navigate("/teacher/profile");

      setFormData({
        phoneNumber: "",
        qualification: "",
        experience: "",
        department: "",
        subjects: "",
        gender: "",
        address: "",
      });
      setProfileImage(null);
    } catch (error) {
      console.error("Error creating teacher:", error);
      toast.error(error.message || "Error occurred");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto overflow-y-auto max-h-[540px] custom-scrollbar">
      <h2 className="text-xl font-semibold mb-4 text-blue-700">
        Apply as Teacher
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <br />
        <br />

        <input
          type="text"
          name="qualification"
          placeholder="Qualification"
          value={formData.qualification}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <br />
        <br />
        <input
          type="number"
          name="experience"
          placeholder="Experience (Years)"
          value={formData.experience}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <br />
        <br />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <br />
        <br />

        <input
          type="text"
          name="subjects"
          placeholder="Subjects (comma-separated)"
          value={formData.subjects}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <br />
        <br />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        >
          <option value="">Select Gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
        </select>
        <br />
        <br />

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />

        <div className="my-4">
          <label
            htmlFor="profileImage"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Upload Profile Image
          </label>
          <input
            id="profileImage"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-600
               file:mr-4 file:py-2 file:px-4
               file:rounded file:border-0
               file:text-sm file:font-semibold
               file:bg-blue-50 file:text-blue-700
               hover:file:bg-blue-100
               cursor-pointer
               focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ApplyTeacher;
