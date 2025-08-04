const express = require("express");
const dotenv = require("dotenv");
const { default: mongoose } = require("mongoose");
const userRoute = require("./Route/userRoute");
const studentRoute = require("./Route/studentRoute");
const teacherRoute = require("./Route/teacherRoute");
const attendyRoute = require("./Route/attendyRoute");
const subjectRoute = require("./Route/subjectRoute");
const eventRoute = require("./Route/eventRoute");
const conflictRoute = require("./Route/conflictRoute");
const app = express();
const cors = require("cors");
dotenv.config();
const PORT = process.env.PORT || 3001;
app.use(express.json());
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(cors());
mongoose
  .connect(process.env.MONGODB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDb Connected SuccessFully"))
  .catch((error) => console.log("MongoDb Connection error:", error));

app.use("/api/users", userRoute);
app.use("/api/students", studentRoute);
app.use("/api/teachers", teacherRoute);
app.use("/api/attendance", attendyRoute);
app.use("/api/subject", subjectRoute);
app.use("/api/posts", eventRoute);
app.use("/api/conflict", conflictRoute);

app.listen(PORT, (req, res) => {
  console.log(`server is running on ${PORT}`);
});
