const { trusted } = require("mongoose");
const Student = require("../Model/StudentModel");
const User = require("../Model/userModel");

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

const createStudent = async (req, res) => {
  try {
    const userId = req.user._id;
    const profileImage = req.file ? req.file.filename : null;

    // Destructure flat fields from req.body
    const {
      phoneNumber,
      caste,
      branch,
      semester,
      subject, // May be array or comma-separated string
      "parent.fatherName": fatherName,
      "parent.fatherPhone": fatherPhone,
      "parent.fatherEmail": fatherEmail,
      "parent.fatherOccupation": fatherOccupation,
      "parent.fatherEducation": fatherEducation,
      "parent.motherName": motherName,
      "parent.motherPhone": motherPhone,
      "parent.motherEmail": motherEmail,
      "parent.motherOccupation": motherOccupation,
      "parent.motherEducation": motherEducation,
    } = req.body;

    // Validate basic fields
    if (!phoneNumber || !caste || !branch || !semester) {
      return res.status(400).json({
        message:
          "All student fields are required (phoneNumber, caste, branch, semester)",
      });
    }

    // Construct and validate parent object
    const parent = {
      fatherName,
      fatherPhone,
      fatherEmail,
      fatherOccupation,
      fatherEducation,
      motherName,
      motherPhone,
      motherEmail,
      motherOccupation,
      motherEducation,
    };

    const isParentValid = Object.values(parent).every(
      (val) => val && val.trim() !== ""
    );
    if (!isParentValid) {
      return res.status(400).json({
        message: "Complete parent data is required",
      });
    }

    // Normalize subject input to array
    const subjectArray = Array.isArray(subject)
      ? subject
      : typeof subject === "string"
      ? subject.split(",").map((s) => s.trim())
      : [];

    if (!subjectArray || subjectArray.length === 0) {
      return res.status(400).json({
        message: "Subject list is required and must be a non-empty array",
      });
    }

    // Validate allowed subjects (you must define this array somewhere)
    const invalidSubjects = subjectArray.filter(
      (s) => !allowedSubjects.includes(s)
    );
    if (invalidSubjects.length > 0) {
      return res.status(400).json({
        message: `Invalid subjects found: ${invalidSubjects.join(", ")}`,
      });
    }

    // Check for existing student data
    const existing = await Student.findOne({ userId });
    if (existing) {
      return res.status(409).json({
        message: "Student data already exists for this user",
      });
    }

    // Save student
    const student = await Student.create({
      userId,
      phoneNumber,
      caste,
      branch,
      semester,
      parent,
      subject: subjectArray,
      profileImage,
    });

    const populatedStudent = await Student.findById(student._id).populate(
      "userId",
      "-password"
    );

    res.status(201).json({
      success: true,
      message: "Student data created successfully",
      student: populatedStudent,
    });
  } catch (error) {
    console.error("Student create error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      phoneNumber,
      caste,
      branch,
      semester,
      subject,
      "parent.fatherName": fatherName,
      "parent.fatherPhone": fatherPhone,
      "parent.fatherEmail": fatherEmail,
      "parent.fatherOccupation": fatherOccupation,
      "parent.fatherEducation": fatherEducation,
      "parent.motherName": motherName,
      "parent.motherPhone": motherPhone,
      "parent.motherEmail": motherEmail,
      "parent.motherOccupation": motherOccupation,
      "parent.motherEducation": motherEducation,
    } = req.body;

    const profileImage = req.file ? req.file.filename : undefined;

    // ✅ Rebuild parent object
    const parent = {
      fatherName,
      fatherPhone,
      fatherEmail,
      fatherOccupation,
      fatherEducation,
      motherName,
      motherPhone,
      motherEmail,
      motherOccupation,
      motherEducation,
    };

    // ✅ Validate fields
    if (!phoneNumber || !caste || !branch || !semester) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: phoneNumber, caste, branch, or semester",
      });
    }

    if (Object.values(parent).some((val) => !val || val.trim() === "")) {
      return res.status(400).json({
        success: false,
        message: "Complete parent information is required.",
      });
    }

    // ✅ Convert subject to array if needed
    const subjectArray = Array.isArray(subject)
      ? subject
      : typeof subject === "string"
      ? subject.split(",").map((s) => s.trim())
      : [];

    if (!subjectArray.length) {
      return res.status(400).json({
        success: false,
        message: "Subject must be a non-empty array.",
      });
    }

    const invalidSubjects = subjectArray.filter(
      (s) => !allowedSubjects.includes(s)
    );
    if (invalidSubjects.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid subject(s): ${invalidSubjects.join(", ")}`,
      });
    }

    // ✅ Final update object
    const updatedFields = {
      phoneNumber,
      caste,
      branch,
      semester,
      parent,
      subject: subjectArray,
    };

    if (profileImage) {
      updatedFields.profileImage = profileImage;
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updatedFields, {
      new: true,
      runValidators: true,
    }).populate("userId", "-password");

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("Update student error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("userId", "-password");
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students." });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate(
      "userId",
      "-password"
    );
    if (!student) return res.status(404).json({ error: "Student not found." });

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student." });
  }
};

// const deleteStudent = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const student = await User.findById(id);
//     if (!student) {
//       return res.status(404).json({ message: "Student not found" });
//     }
//     if (student.role !== "student") {
//       return res.status(403).json({ message: "User is not a student " });
//     }
//     await User.findByIdAndDelete(id);
//     res.status(200).json({ message: "Student deleted successfully" });
//   } catch (error) {
//     console.log("Delete student error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
module.exports = {
  updateStudent,
  createStudent,
  getAllStudents,
  getStudentById,
};
