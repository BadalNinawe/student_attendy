const express = require("express");
const DailySchedule = require("../Model/subjectModel");
const router = express.Router();
const postSchedule = async (req, res) => {
  try {
    const newSchedule = new DailySchedule(req.body);
    const saved = await newSchedule.save();
    res.status(201).json(saved);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};

const getAllSchedule = async (req, res) => {
  try {
    const allSchedules = await DailySchedule.find().sort({ date: 1 });
    res.status(200).json(allSchedules);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

const getScheduleByDate = async (req, res) => {
  try {
    const inputDate = new Date(req.params.date);

    const startOfDay = new Date(inputDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(inputDate.setHours(23, 59, 59, 999));

    const schedule = await DailySchedule.findOne({
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

    if (!schedule) {
      return res
        .status(404)
        .json({ error: "Schedule not found for this date" });
    }

    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateById = async (req, res) => {
  try {
    const updated = await DailySchedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!updated)
      return res.status(404).json({ message: "Schedule not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteById = async (req, res) => {
  try {
    const deleted = await DailySchedule.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Schedule not found" });
    res.json({ message: "Schedule deleted", deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  postSchedule,
  getAllSchedule,
  getScheduleByDate,
  updateById,
  deleteById,
};
