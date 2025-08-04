import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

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

  const [profileFile, setProfileFile] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/students/getAllStudents",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const student = res.data.find((s) => s._id === id);
        if (!student) {
          toast.error("Student not found.");
          return;
        }

        setForm({
          branch: student.branch || "",
          caste: student.caste || "",
          phoneNumber: student.phoneNumber || "",
          semester: student.semester?.toString() || "",
          subjects: student.subject || [],
          mother: {
            name: student.parent?.motherName || "",
            phone: student.parent?.motherPhone || "",
            email: student.parent?.motherEmail || "",
            education: student.parent?.motherEducation || "",
            occupation: student.parent?.motherOccupation || "",
          },
          father: {
            name: student.parent?.fatherName || "",
            phone: student.parent?.fatherPhone || "",
            email: student.parent?.fatherEmail || "",
            education: student.parent?.fatherEducation || "",
            occupation: student.parent?.fatherOccupation || "",
          },
        });
      } catch (err) {
        console.error("Failed to fetch student:", err);
        toast.error("Failed to load student data.");
      }
    };

    fetchStudent();
  }, [id, token]);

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

  const handleFileChange = (e) => {
    setProfileFile(e.target.files[0]);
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
        "Please fill all student fields and select at least one subject."
      );
      return false;
    }

    const requiredFields = [
      "name",
      "phone",
      "email",
      "education",
      "occupation",
    ];
    for (const field of requiredFields) {
      if (!mother[field] || !father[field]) {
        toast.error(`Please fill ${field} for both parents.`);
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
      formData.append("subject", form.subjects.join(","));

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

      if (profileFile) {
        formData.append("profile", profileFile);
      }

      const response = await axios.put(
        `http://localhost:8080/api/students/updatestudent/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        toast.success("Student updated successfully!");
        navigate("/student/profile");
      } else {
        toast.error("Failed to update student.");
      }
    } catch (err) {
      console.error("Error updating student:", err);
      toast.error("Update failed.");
    }
  };

  return (
    <div className="container mx-auto p-6 max-h-[90vh] overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Student</h2>

      {/* Student Details */}
      <div className="mb-6 bg-white shadow-md p-4 rounded">
        <h5 className="text-lg font-semibold mb-4">Student Details</h5>
        <div className="grid grid-cols-2 gap-4">
          {["branch", "caste", "phoneNumber", "semester"].map((field) => (
            <input
              key={field}
              id={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              type={field === "semester" ? "number" : "text"}
              className="p-2 border"
            />
          ))}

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

          {/* File Upload */}
          <div className="col-span-2 mt-4">
            <label className="block font-medium mb-2" htmlFor="profile">
              Upload Profile Image:
            </label>
            <input
              type="file"
              id="profile"
              name="profile"
              accept="image/*"
              onChange={handleFileChange}
              className="p-2 border"
            />
          </div>
        </div>
      </div>

      {/* Parent Info */}
      {["mother", "father"].map((parent) => (
        <div key={parent} className="mb-6 bg-white shadow-md p-4 rounded">
          <h5 className="text-lg font-semibold mb-4">
            {parent.charAt(0).toUpperCase() + parent.slice(1)} Details
          </h5>
          <div className="grid grid-cols-2 gap-4">
            {["name", "phone", "email", "education", "occupation"].map(
              (field) => (
                <input
                  key={field}
                  id={field}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  onChange={(e) => handleChange(e, parent)}
                  className="p-2 border"
                  value={form[parent][field]}
                />
              )
            )}
          </div>
        </div>
      ))}

      <div className="text-center">
        <button
          onClick={handleSubmit}
          className="btn btn-primary px-5 py-2 bg-blue-600 text-white rounded"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default UpdateStudent;
