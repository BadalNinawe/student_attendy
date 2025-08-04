const Attendy = require("../Model/attendySchema");

const markAttendance = async (req, res) => {
  try {
    const { studentId, subject, status } = req.body;
    const markedBy = req.user._id;

    if (!studentId || !subject || !status) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const alreadyMarked = await Attendy.findOne({
      markedBy,
      studentId,
      subject,
      date: { $gte: today, $lt: tomorrow },
    });

    if (alreadyMarked) {
      return res.status(400).json({
        message: `Attendance already marked for this student in "${subject}" today.`,
      });
    }

    const newRecord = new Attendy({
      studentId,
      subject,
      status: status.toLowerCase(),
      markedBy,
      presentCount: status.toLowerCase() === "present" ? 1 : 0,
      absentCount: status.toLowerCase() === "absent" ? 1 : 0,
    });

    await newRecord.save();

    res.status(201).json({
      message: "Attendance marked successfully.",
      data: newRecord,
    });
  } catch (err) {
    console.error("Error marking attendance:", err);
    res.status(500).json({ message: "Server error." });
  }
};

const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendy.find()
      .populate({
        path: "studentId",
        populate: { path: "userId", select: "fullName email" },
      })
      .populate("markedBy", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json(records);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching attendance." });
  }
};

module.exports = { markAttendance, getAllAttendance };
