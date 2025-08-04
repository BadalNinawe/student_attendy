import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  const [conflictCount, setConflictCount] = useState(0);
  const [pendingDocsCount, setPendingDocsCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchCounts = async () => {
      try {
        // Fetch unresolved messages
        const conflictRes = await axios.get(
          "http://localhost:8080/api/conflict/getAllMessage",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setConflictCount(conflictRes.data.length);

        // Fetch pending teacher document approvals
        const pendingRes = await axios.get(
          "http://localhost:8080/api/teachers/getPendingTeachers",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setPendingDocsCount(pendingRes.data.data.length);
      } catch (error) {
        console.error("Error fetching sidebar counts:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <aside className="w-64 h-[630px] bg-blue-100 p-6 shadow-md m-2 rounded-2">
      <h4 className="text-xl font-semibold mb-6 ml-5 text-blue-800">
        Admin_Panel
      </h4>

      <ul className="space-y-4 text-blue-700 font-medium my-10">
        <li>
          <Link
            to="common/collegeInfo"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Teacher_Info
          </Link>
        </li>
        <li>
          <Link
            to="/admin/profile"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Profile
          </Link>
        </li>

        <li>
          <Link
            to="/admin/presentyStatus"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Detention_List
          </Link>
        </li>

        <li>
          <Link
            to="/admin/notification"
            className="flex items-center justify-between px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            <span>Notification</span>
            {pendingDocsCount > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs font-semibold text-white bg-red-600 rounded-full">
                {pendingDocsCount}
              </span>
            )}
          </Link>
        </li>

        <li>
          <Link
            to="/admin/attendenceHistory"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Attendance History
          </Link>
        </li>

        <li>
          <Link
            to="/admin/postTimetable"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Post_Class_Schedule
          </Link>
        </li>

        <li>
          <Link
            to="/admin/eventPost"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Post_Event
          </Link>
        </li>

        <li>
          <Link
            to="/admin/post-update"
            className="flex items-center px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Show_Post
          </Link>
        </li>

        <li>
          <Link
            to="/admin/feedback"
            className="flex items-center justify-between px-4 py-2 rounded-md bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            <span>Problem</span>
            {conflictCount > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs font-semibold text-white bg-red-600 rounded-full">
                {conflictCount}
              </span>
            )}
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default AdminSidebar;
