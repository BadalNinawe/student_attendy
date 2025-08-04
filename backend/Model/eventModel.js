const mongoose = require("mongoose");

const getCurrentDate = () => {
  const now = new Date();
  return now.toISOString().split("T")[0];
};

const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().split(" ")[0];
};

const PostSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, default: getCurrentDate },
  time: { type: String, default: getCurrentTime },
});
const postEvent = new mongoose.model("postEvent", PostSchema);
module.exports = postEvent;
