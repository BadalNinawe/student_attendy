const Teacher = require("../Model/TeacherModel");

const createTeacher = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      phoneNumber,
      qualification,
      experience,
      department,
      gender,
      address,
    } = req.body;

    let subjects = req.body.subjects;
    if (typeof subjects === "string") {
      subjects = subjects.split(",").map((s) => s.trim());
    }

    const profileImage = req.file ? req.file.filename : undefined;

    if (
      !phoneNumber ||
      !qualification ||
      !experience ||
      !department ||
      !Array.isArray(subjects) ||
      subjects.length === 0 ||
      !gender ||
      !address
    ) {
      return res.status(400).json({
        message: "All required fields must be provided.",
      });
    }

    const existing = await Teacher.findOne({ userId });
    if (existing) {
      return res.status(409).json({
        message: "Teacher already exists for this user.",
      });
    }

    const teacherData = {
      userId,
      phoneNumber,
      qualification,
      experience,
      department,
      subjects,
      gender,
      address,
      profileImage,
      isTeacher: "pending",
    };

    const teacher = await Teacher.create(teacherData);

    const populatedTeacher = await Teacher.findById(teacher._id).populate(
      "userId",
      "-password"
    );

    res.status(201).json({
      message: "Teacher created successfully",
      teacher: populatedTeacher,
    });
  } catch (error) {
    console.error("Create Teacher error:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const userId = req.user._id;
    const teacherId = req.params.id;

    let {
      phoneNumber,
      qualification,
      experience,
      department,
      subjects,
      gender,
      address,
    } = req.body;

    // Normalize subjects (string or array)
    if (typeof subjects === "string") {
      subjects = subjects.split(",").map((s) => s.trim());
    }

    const profileImage = req.file ? req.file.filename : undefined;

    // Build update object
    const updateData = {};
    if (phoneNumber) updateData.phoneNumber = phoneNumber;
    if (qualification) updateData.qualification = qualification;
    if (experience) updateData.experience = experience;
    if (department) updateData.department = department;
    if (Array.isArray(subjects) && subjects.length > 0)
      updateData.subjects = subjects;
    if (gender) updateData.gender = gender;
    if (address) updateData.address = address;
    if (profileImage) updateData.profileImage = profileImage;

    // Find teacher by _id and userId (to ensure ownership)
    const updatedTeacher = await Teacher.findOneAndUpdate(
      { _id: teacherId, userId },
      { $set: updateData },
      { new: true }
    ).populate("userId", "-password");

    if (!updatedTeacher) {
      return res.status(404).json({
        message: "Teacher not found or you are not authorized to update",
      });
    }

    res.status(200).json({
      message: "Teacher profile updated successfully",
      teacher: updatedTeacher,
    });
  } catch (error) {
    console.error("Update Teacher error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const getPendingTeachers = async (req, res) => {
  try {
    const pendingTeachers = await Teacher.find({
      isTeacher: "pending",
      isAdmin: false, // Add this condition
    }).populate("userId", "fullName email role");

    return res.status(200).json({
      success: true,
      message: "Pending teachers fetched successfully",
      data: pendingTeachers,
    });
  } catch (err) {
    console.error("Error fetching pending teachers:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch pending teachers",
      error: err.message,
    });
  }
};

const getTeacherData = async (req, res) => {
  try {
    const userId = req.user._id;
    const teacher = await Teacher.findOne({ userId }).populate(
      "userId",
      "fullName email"
    );

    if (!teacher) {
      return res.status(404).json({ message: "Teacher profile not found" });
    }

    const profileData = {
      fullName: teacher.userId.fullName,
      email: teacher.userId.email,
      teacherId: teacher._id,
      phoneNumber: teacher.phoneNumber,
      qualification: teacher.qualification,
      experience: teacher.experience,
      department: teacher.department,
      subjects: teacher.subjects,
      gender: teacher.gender,
      address: teacher.address,
    };

    res.status(200).json(profileData);
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params; // teacher id from URL

    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    await Teacher.findByIdAndDelete(id);

    res.status(200).json({ message: "Teacher deleted successfully" });
  } catch (error) {
    console.error("Error deleting teacher:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getApprovedAdmins = async (req, res) => {
  try {
    const approvedAdmins = await Teacher.find({
      isAdmin: true,
      isTeacher: "approved",
    }).populate("userId", "fullName email role");

    return res.status(200).json({
      success: true,
      message: "Approved admin teachers fetched successfully",
      data: approvedAdmins,
    });
  } catch (err) {
    console.error("Error fetching approved admins:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch approved admins",
      error: err.message,
    });
  }
};

const getAdminData = async (req, res) => {
  try {
    const adminTeachers = await Teacher.find({
      isTeacher: "approved",
      isAdmin: true,
    }).populate("userId", "-password");

    res.status(200).json(adminTeachers);
  } catch (error) {
    console.error("Error fetching approved admin teachers:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const approveTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      { isTeacher: "approved" },
      { new: true }
    );
    if (!teacher) {
      return res
        .status(404)
        .json({ success: false, message: "Teacher not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Teacher approved", data: teacher });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

const rejectTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      { isTeacher: "rejected" },
      { new: true }
    );
    if (!teacher) {
      return res
        .status(404)
        .json({ success: false, message: "Teacher not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Teacher rejected", data: teacher });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("userId", "fullName email role") // populate selected fields from User
      .exec();

    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers,
    });
  } catch (error) {
    console.error("Error fetching teachers:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  createTeacher,
  updateTeacher,
  getAdminData,
  getTeacherData,
  deleteTeacher,
  getPendingTeachers,
  getApprovedAdmins,
  approveTeacher,
  rejectTeacher,
  getAllTeachers,
};
