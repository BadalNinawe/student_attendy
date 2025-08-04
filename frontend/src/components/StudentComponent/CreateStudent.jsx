import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateStudent = () => {
  const navigate = useNavigate();
  const allowedSubjects = [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Software Engineering",
    "Theory of Computation",
    "Programming Languages",
    "Computer Architecture",
    "Cybersecurity",
    "Web Development",
    "Statistics & Probability",
    "Data Mining",
    "Data Visualization",
    "Machine Learning",
    "Big Data Analytics",
    "Data Wrangling & Preprocessing",
    "Python/R Programming",
    "Predictive Modeling",
    "Data Ethics & Privacy",
    "Deep Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Reinforcement Learning",
    "Robotics",
    "AI Ethics",
    "Knowledge Representation & Reasoning",
    "Expert Systems",
    "Robotics Fundamentals",
    "Control Systems",
    "Sensors & Actuators",
    "Embedded Systems",
    "Kinematics & Dynamics",
    "Robot Operating Systems (ROS)",
    "Mechatronics",
    "Autonomous Systems",
  ];

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    branch: "",
    caste: "",
    phoneNumber: "",
    semester: "",
    subjects: [],
    mother: {
      name: "",
      phone: "",
      email: "",
      education: "",
      occupation: "",
    },
    father: {
      name: "",
      phone: "",
      email: "",
      education: "",
      occupation: "",
    },
  });

  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadedFilename, setUploadedFilename] = useState(null);

  const handleChange = (e, parentType = null) => {
    const { id, value } = e.target;
    if (parentType) {
      setForm((prev) => ({
        ...prev,
        [parentType]: {
          ...prev[parentType],
          [id]: value,
        },
      }));
    } else {
      setForm((prev) => ({ ...prev, [id]: value }));
    }
  };

  const validateForm = () => {
    const { branch, caste, phoneNumber, semester, subjects, mother, father } =
      form;

    if (
      !branch ||
      !caste ||
      !phoneNumber ||
      !semester ||
      subjects.length === 0
    ) {
      toast.error(
        "Please fill all student details and select at least one subject."
      );
      return false;
    }

    const fields = ["name", "phone", "email", "education", "occupation"];
    for (const field of fields) {
      if (!mother[field].trim() || !father[field].trim()) {
        toast.error(`Missing parent field: ${field}`);
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const formData = new FormData();
      formData.append("phoneNumber", form.phoneNumber);
      formData.append("caste", form.caste);
      formData.append("branch", form.branch);
      formData.append("semester", form.semester);

      form.subjects.forEach((subj) => formData.append("subject", subj));

      formData.append("parent.fatherName", form.father.name);
      formData.append("parent.fatherPhone", form.father.phone);
      formData.append("parent.fatherEmail", form.father.email);
      formData.append("parent.fatherEducation", form.father.education);
      formData.append("parent.fatherOccupation", form.father.occupation);
      formData.append("parent.motherName", form.mother.name);
      formData.append("parent.motherPhone", form.mother.phone);
      formData.append("parent.motherEmail", form.mother.email);
      formData.append("parent.motherEducation", form.mother.education);
      formData.append("parent.motherOccupation", form.mother.occupation);

      if (profileImage) {
        formData.append("profile", profileImage);
      }

      const response = await axios.post(
        "http://localhost:8080/api/students/createstudent",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        navigate("/student/profile");
        toast.success("Student created successfully!");

        // If backend returns uploaded file name (e.g. 1754195533010.jpg)
        const uploaded = response.data.student?.profileImage;
        if (uploaded) {
          setUploadedFilename(uploaded);
        }

        // Optionally reset form or image
        // setForm({...}) / setProfileImage(null)
      } else {
        toast.error("Failed to create student.");
      }
    } catch (err) {
      console.error("Create student error:", err);
      toast.error("Failed to create student.");
    }
  };

  return (
    <div className="container mx-auto p-6 h-[540px] overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Student</h2>

      {/* Student Details */}
      <div className="studentDetail mb-6 bg-white shadow-md p-4 rounded">
        <h5 className="text-lg font-semibold mb-4">Student Details</h5>
        <div className="grid grid-cols-2 gap-4">
          <input
            id="branch"
            placeholder="Branch"
            onChange={handleChange}
            className="p-2 border"
            value={form.branch}
          />
          <input
            id="caste"
            placeholder="Caste"
            onChange={handleChange}
            className="p-2 border"
            value={form.caste}
          />
          <input
            id="phoneNumber"
            placeholder="Phone"
            type="tel"
            onChange={handleChange}
            className="p-2 border"
            value={form.phoneNumber}
          />
          <input
            id="semester"
            placeholder="Semester"
            type="number"
            min={1}
            max={12}
            onChange={handleChange}
            className="p-2 border"
            value={form.semester}
          />

          {/* Subject Selection */}
          <div className="col-span-2">
            <label className="block font-medium mb-2">Select Subjects:</label>
            <div className="grid grid-cols-2 gap-2">
              {allowedSubjects.map((subject) => (
                <label key={subject} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    value={subject}
                    checked={form.subjects.includes(subject)}
                    onChange={(e) => {
                      const { checked, value } = e.target;
                      setForm((prev) => ({
                        ...prev,
                        subjects: checked
                          ? [...prev.subjects, value]
                          : prev.subjects.filter((s) => s !== value),
                      }));
                    }}
                  />
                  {subject}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Image Upload */}
      <div className="mb-6 bg-white shadow-md p-4 rounded">
        <h5 className="text-lg font-semibold mb-4">Upload Profile Image</h5>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            setProfileImage(file);
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => {
                setPreviewUrl(reader.result);
              };
              reader.readAsDataURL(file);
            }
          }}
          className="p-2 border w-full"
        />

        {/* Preview Selected Image */}
        {previewUrl && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-1">Preview:</p>
            <img
              src={previewUrl}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-full border"
            />
          </div>
        )}
      </div>

      {/* Mother Details */}
      <div className="motherDetail mb-6 bg-white shadow-md p-4 rounded">
        <h5 className="text-lg font-semibold mb-4">Mother Details</h5>
        <div className="grid grid-cols-2 gap-4">
          {["name", "phone", "email", "education", "occupation"].map(
            (field) => (
              <input
                key={field}
                id={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                onChange={(e) => handleChange(e, "mother")}
                className="p-2 border"
                value={form.mother[field]}
                type={
                  field === "email"
                    ? "email"
                    : field === "phone"
                    ? "tel"
                    : "text"
                }
              />
            )
          )}
        </div>
      </div>

      {/* Father Details */}
      <div className="fatherDetail mb-6 bg-white shadow-md p-4 rounded">
        <h5 className="text-lg font-semibold mb-4">Father Details</h5>
        <div className="grid grid-cols-2 gap-4">
          {["name", "phone", "email", "education", "occupation"].map(
            (field) => (
              <input
                key={field}
                id={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                onChange={(e) => handleChange(e, "father")}
                className="p-2 border"
                value={form.father[field]}
                type={
                  field === "email"
                    ? "email"
                    : field === "phone"
                    ? "tel"
                    : "text"
                }
              />
            )
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="text-center">
        <button
          onClick={handleSubmit}
          className="btn btn-primary px-5 py-2 bg-green-600 text-white rounded"
        >
          Create
        </button>
      </div>

      {/* Uploaded Image Display */}
      {uploadedFilename && (
        <div className="mt-6 text-center">
          <p className="text-sm mb-2 text-gray-700">Uploaded Profile Image:</p>
          <img
            src={`http://localhost:8080/uploads/${uploadedFilename}`}
            alt="Uploaded Profile"
            className="w-32 h-32 object-cover rounded-full border mx-auto"
          />
        </div>
      )}
    </div>
  );
};

export default CreateStudent;
