import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AttendanceHistory = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [dates, setDates] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/attendance/getAllAttendece",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = res.data;

        const subjectSet = new Set(data.map((entry) => entry.subject));
        setSubjects(Array.from(subjectSet));

        const dateSet = new Set(
          data.map((entry) => new Date(entry.date).toLocaleDateString("en-CA"))
        );
        setDates(Array.from(dateSet));

        const semesterSet = new Set(
          data.map((entry) => entry?.studentId?.semester)
        );
        setSemesters(Array.from(semesterSet));

        setAttendanceData(data);
        setFilteredData(data);
      } catch (err) {
        console.error("Error fetching attendance:", err);
        toast.error("Failed to fetch attendance.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [token]);

  useEffect(() => {
    let filtered = attendanceData;

    if (selectedSubject) {
      filtered = filtered.filter((entry) => entry.subject === selectedSubject);
    }

    if (selectedDate) {
      filtered = filtered.filter(
        (entry) =>
          new Date(entry.date).toLocaleDateString("en-CA") === selectedDate
      );
    }

    if (selectedSemester) {
      filtered = filtered.filter(
        (entry) => String(entry?.studentId?.semester) === selectedSemester
      );
    }

    setFilteredData(filtered);
  }, [selectedSubject, selectedDate, selectedSemester, attendanceData]);

  const calculatePercentage = () => {
    if (filteredData.length === 0) return 0;

    const presentCount = filteredData.filter(
      (entry) => entry.status === "present"
    ).length;

    return ((presentCount / filteredData.length) * 100).toFixed(2);
  };

  if (loading) return <p>Loading attendance data...</p>;

  return (
    <div
      className="p-6"
      style={{
        maxHeight: "90vh",
        overflowY: "scroll",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <h2 className="text-xl font-bold mb-4">Attendance Records</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <div>
          <label className="mr-2 font-medium">Filter by Subject:</label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded"
          >
            <option value="">All Subjects</option>
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium">Filter by Date:</label>
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded"
          >
            <option value="">All Dates</option>
            {dates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mr-2 font-medium">Filter by Semester:</label>
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded"
          >
            <option value="">All Semesters</option>
            {semesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Attendance Percentage */}
      <div className="mb-4 text-lg font-medium text-blue-700">
        Attendance Percentage: <span>{calculatePercentage()}%</span>
      </div>

      {/* Attendance Table */}
      {filteredData.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Full Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Branch</th>
              <th className="border px-4 py-2">Semester</th>
              <th className="border px-4 py-2">Subject</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((entry) => {
              const student = entry.studentId;
              const user = student?.userId;
              const formattedDate = new Date(entry.date).toLocaleDateString();

              return (
                <tr key={entry._id}>
                  <td className="border px-4 py-2">
                    {user?.fullName || "N/A"}
                  </td>
                  <td className="border px-4 py-2">{user?.email || "N/A"}</td>
                  <td className="border px-4 py-2">{student?.branch}</td>
                  <td className="border px-4 py-2">{student?.semester}</td>
                  <td className="border px-4 py-2">{entry.subject}</td>
                  <td
                    className={`border px-4 py-2 font-medium ${
                      entry.status === "present"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {entry.status}
                  </td>
                  <td className="border px-4 py-2">{formattedDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AttendanceHistory;
