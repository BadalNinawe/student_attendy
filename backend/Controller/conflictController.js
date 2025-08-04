const Conflict = require("../Model/conflictSchema");

const postConflict = async (req, res) => {
  try {
    const { fullName, email, message, role } = req.body;

    const newConflict = new Conflict({ fullName, email, message, role });
    const savedConflict = await newConflict.save();

    return res.status(201).json(savedConflict);
  } catch (error) {
    return res.status(400).json({
      error: "Failed to save conflict",
      details: error.message,
    });
  }
};

const getAllConflicts = async (req, res) => {
  try {
    const conflicts = await Conflict.find().sort({ createdAt: -1 });
    res.json(conflicts);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch conflicts",
      details: error.message,
    });
  }
};

const deleteConflicts = async (req, res) => {
  try {
    await Conflict.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Feedback deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete message" });
  }
};

module.exports = { postConflict, getAllConflicts, deleteConflicts };
