import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./components/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Profile from "./components/StudentComponent/Profile";
import Contact from "./components/StudentComponent/Contact";
import AttendanceCard from "./components/StudentComponent/AttendanceCard";

import CollegeInfo from "./components/StudentComponent/CollegeInfo";
import Schedule from "./components/StudentComponent/Schedule";
import ApplyTeacher from "./components/TeacherComponent/ApplyTeacher";
import MarkPresent from "./components/TeacherComponent/MarkPresent";
import FeedBack from "./components/AdminComponent/FeedBack";
import PostEventSlot from "./components/AdminComponent/PostEventSlot";
import PostSchedule from "./components/AdminComponent/PostSchedule";
import AttendenceHistory from "./components/AdminComponent/AttendenceHistory";
import Notification from "./components/AdminComponent/Notification";
import PresentyStatus from "./components/AdminComponent/PresentyStatus";
import PostUpdate from "./components/AdminComponent/PostUpdate";
import Update from "./components/AdminComponent/Update";
import AdminProfile from "./components/AdminComponent/AdminProfile";
import UpadateAdmin from "./components/AdminComponent/UpadateAdmin";
import ProtectedRoute from "./components/middleware/ProtectedRoute";
import TeacherProfile from "./components/TeacherComponent/TeacherProfile";
import UpdateTeacher from "./components/TeacherComponent/UpdateTeacher";
import ProfileTeacher from "./components/TeacherComponent/ProfileTeacher";
import UpdateStudent from "./components/StudentComponent/UpdateStudent";
import CreateStudent from "./components/StudentComponent/CreateStudent";
import EventSlot from "./components/StudentComponent/EventSlot";

const App = () => {
  return (
    <Router>
      <div className="hide-scrollbar h-screen overflow-y-scroll">
        <ToastContainer />
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />}>
            <Route
              path="common/collegeInfo"
              element={
                <ProtectedRoute>
                  <CollegeInfo />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/profile/createStudent"
              element={
                <ProtectedRoute>
                  <CreateStudent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile/update/:id"
              element={
                <ProtectedRoute>
                  <UpdateStudent />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/presentyStatus"
              element={
                <ProtectedRoute>
                  <AttendanceCard />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/classTable"
              element={
                <ProtectedRoute>
                  {" "}
                  <Schedule />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/sessionSlot"
              element={
                <ProtectedRoute>
                  <EventSlot />
                </ProtectedRoute>
              }
            />
            <Route
              path="student/support"
              element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/profile"
              element={
                <ProtectedRoute>
                  <ProfileTeacher />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/profile/update/:id"
              element={
                <ProtectedRoute>
                  <UpdateTeacher />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/applyTeacher"
              element={
                <ProtectedRoute>
                  {" "}
                  <ApplyTeacher />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/markAttendence"
              element={
                <ProtectedRoute>
                  {" "}
                  <MarkPresent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/classTable"
              element={
                <ProtectedRoute>
                  {" "}
                  <Schedule />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/sessionSlot"
              element={
                <ProtectedRoute>
                  <PostUpdate />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/support"
              element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/profile"
              element={
                <ProtectedRoute>
                  <AdminProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/profile/update/:id"
              element={
                <ProtectedRoute>
                  <UpadateAdmin />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/presentyStatus"
              element={
                <ProtectedRoute>
                  <PresentyStatus />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/notification"
              element={
                <ProtectedRoute>
                  <Notification />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/attendenceHistory"
              element={
                <ProtectedRoute>
                  {" "}
                  <AttendenceHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/postTimetable"
              element={
                <ProtectedRoute>
                  <PostSchedule />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/eventPost"
              element={
                <ProtectedRoute>
                  <PostEventSlot />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/feedback"
              element={
                <ProtectedRoute>
                  <FeedBack />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/post-update"
              element={
                <ProtectedRoute>
                  <PostUpdate />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/post/update/:postId"
              element={
                <ProtectedRoute>
                  <Update />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </div>
    </Router>
  );
};

export default App;
