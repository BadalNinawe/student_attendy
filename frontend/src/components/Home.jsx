import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import StudentSidebar from "./Sidebar/StudentSidebar";
import TeacherSidebar from "./Sidebar/TeacherSidebar";
import AdminSidebar from "./Sidebar/AdminSidebar";
import axios from "axios";

const Home = () => {
  const [sidebarType, setSidebarType] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      if (!userStr) return;

      const user = JSON.parse(userStr);

      if (user.role === "student") {
        setSidebarType("student");
        return;
      }

      if (user.role === "teacher") {
        try {
          const res = await axios.get(
            "http://localhost:8080/api/teachers/getAllTeachers",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          const teacherList = res.data.data;

          const currentTeacher = teacherList.find(
            (t) => t.userId?._id === user._id
          );

          if (currentTeacher) {
            if (currentTeacher.isAdmin) {
              setSidebarType("admin"); // Teacher + Admin
            } else {
              setSidebarType("teacher"); // Regular Teacher
            }
          } else {
            // fallback if teacher profile is not found
            setSidebarType("teacher");
          }
        } catch (err) {
          console.error("Failed to fetch teacher data:", err);
        }
      }
    };

    fetchUserRole();
  }, []);

  const renderSidebar = () => {
    if (sidebarType === "admin") return <AdminSidebar />;
    if (sidebarType === "teacher") return <TeacherSidebar />;
    if (sidebarType === "student") return <StudentSidebar />;
    return null;
  };

  return (
    <div>
      <Navbar />
      <div className="flex">
        {renderSidebar()}
        <div className="flex-1 bg-blue-100 p-6 m-2 rounded">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
