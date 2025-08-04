import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const TeacherSidebar = () => {
  const [isTeacher, setIsTeacher] = useState(null); // approved, pending, rejected
  const [role, setRole] = useState("teacher");

  useEffect(() => {
    const checkTeacherApproval = async () => {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");
      if (!userStr || !token) return;

      const currentUser = JSON.parse(userStr);
      const userId = currentUser._id;
      setRole(currentUser.role);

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
        console.log(teacherList);

        const currentTeacher = teacherList.find(
          (teacher) => teacher.userId && teacher.userId._id === userId
        );
        console.log(currentTeacher);

        if (currentTeacher) {
          setIsTeacher(currentTeacher.isTeacher); // approved / pending / rejected
        } else {
          setIsTeacher("pending"); // fallback if not found
        }
      } catch (err) {
        console.error("Error fetching teachers:", err);
      }
    };

    checkTeacherApproval();
  }, []);

  if (!isTeacher) {
    return <div className="p-6">Loading teacher sidebar...</div>;
  }

  return (
    <aside className="w-64 h-[630px] bg-blue-100 p-6 shadow-md m-2 rounded-2">
      <h4 className="text-xl font-semibold mb-6 ml-5 text-blue-800">
        {role === "teacher" ? "Teacher Panel" : "Student Panel"}
      </h4>

      <ul className="space-y-4 text-blue-700 font-medium my-10">
        {/* <li>
          <Link
            to="common/collegeInfo"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
            style={{ textDecoration: "none" }}
          >
            College_Info
          </Link>
        </li> */}
        <li>
          <Link
            to="/teacher/profile"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
            style={{ textDecoration: "none" }}
          >
            Profile
          </Link>
        </li>
        {isTeacher === "pending" ? (
          <li>
            <Link
              to="/teacher/applyTeacher"
              className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
              style={{ textDecoration: "none" }}
            >
              Apply_Teacher
            </Link>
          </li>
        ) : (
          <li>
            <Link
              to="/teacher/markAttendence"
              className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
              style={{ textDecoration: "none" }}
            >
              Mark_Present
            </Link>
          </li>
        )}
        <li>
          <Link
            to="/teacher/classTable"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
            style={{ textDecoration: "none" }}
          >
            Class_Schedule
          </Link>
        </li>
        <li>
          <Link
            to="/teacher/sessionSlot"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
            style={{ textDecoration: "none" }}
          >
            Event_Slot
          </Link>
        </li>
        <li>
          <Link
            to="/teacher/support"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm"
            style={{ textDecoration: "none" }}
          >
            Support
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default TeacherSidebar;
