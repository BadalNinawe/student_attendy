import React from "react";
import { Link } from "react-router-dom";

const StudentSidebar = () => {
  return (
    <aside className="w-64 h-[630px] bg-blue-100 p-6 shadow-md m-2 rounded-2">
      <h4 className="text-xl font-semibold mb-6    ml-5 text-blue-800 ">
        Student_Panel
      </h4>
      <ul className="space-y-4 text-blue-700 font-medium my-10">
        {/* <li>
          <Link
            to="common/collegeInfo"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            College_Info
          </Link>
        </li> */}
        <li>
          <Link
            to="student/profile"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Profile
          </Link>
        </li>

        <li>
          <Link
            to="student/presentyStatus"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Presenty_Status
          </Link>
        </li>

        <li>
          <Link
            to="student/classTable"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Class_Schedule
          </Link>
        </li>
        <li>
          <Link
            to="student/sessionSlot"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Event_Update
          </Link>
        </li>
        <li>
          <Link
            to="/student/support"
            className="flex items-center px-4 py-2 rounded-md text-blue-700 bg-white hover:bg-blue-200 hover:text-blue-900 transition duration-200 shadow-sm no-underline"
            style={{ textDecoration: "none" }}
          >
            Support
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default StudentSidebar;
