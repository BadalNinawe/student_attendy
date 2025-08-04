import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MarkPresent = () => {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [uniqueSubjects, setUniqueSubjects] = useState([]);
  const [uniqueSemesters, setUniqueSemesters] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/students/getAllStudents",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const allStudents = response.data;
        setStudents(allStudents);

        // Extract unique subjects
        const subjectsSet = new Set();
        allStudents.forEach((student) =>
          student.subject?.forEach((subj) => subjectsSet.add(subj))
        );
        setUniqueSubjects(Array.from(subjectsSet));

        // Extract unique semesters
        const semestersSet = new Set(
          allStudents.map((student) => student.semester)
        );
        setUniqueSemesters(Array.from(semestersSet).sort());
      } catch (err) {
        console.error(
          "Failed to fetch students:",
          err.response?.data || err.message
        );
        toast.error("Failed to fetch students.");
      }
    };

    fetchStudents();
  }, [token]);

  const handleAttendance = async (studentId, status) => {
    if (!selectedSubject) {
      toast.error("Please select a subject before marking attendance.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/attendance/mark",
        {
          studentId,
          subject: selectedSubject,
          status: status.toLowerCase(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAttendance((prev) => ({
        ...prev,
        [studentId]: status,
      }));

      toast.success(response.data.message);
    } catch (err) {
      console.error(
        "Error marking attendance:",
        err.response?.data || err.message
      );
      toast.error(err.response?.data?.message || "Failed to mark attendance.");
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchSubject = selectedSubject
      ? student.subject?.includes(selectedSubject)
      : true;

    const matchSemester = selectedSemester
      ? String(student.semester) === selectedSemester
      : true;

    return matchSubject && matchSemester;
  });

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

      <h2 className="text-xl font-semibold mb-4">Mark Attendance</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {/* Subject Filter */}
        <div>
          <label htmlFor="subjectSelect" className="mr-2 font-medium">
            Filter by Subject:
          </label>
          <select
            id="subjectSelect"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded"
          >
            <option value="">All Subjects</option>
            {uniqueSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        {/* Semester Filter */}
        <div>
          <label htmlFor="semesterSelect" className="mr-2 font-medium">
            Filter by Semester:
          </label>
          <select
            id="semesterSelect"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="border border-gray-300 px-3 py-1 rounded"
          >
            <option value="">All Semesters</option>
            {uniqueSemesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Attendance Table */}
      {filteredStudents.length === 0 ? (
        <p>No students found for the selected filters.</p>
      ) : (
        <table className="min-w-full table-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border border-gray-300 px-4 py-2">Full Name</th>
              <th className="border border-gray-300 px-4 py-2">Branch</th>
              <th className="border border-gray-300 px-4 py-2">Semester</th>
              <th className="border border-gray-300 px-4 py-2">Action</th>
              <th className="border border-gray-300 px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => {
              const studentId = student._id;
              const markedStatus = attendance[studentId];
              return (
                <tr key={studentId}>
                  <td className="border px-4 py-2">
                    {student.userId?.fullName || "N/A"}
                  </td>
                  <td className="border px-4 py-2">{student.branch}</td>
                  <td className="border px-4 py-2">{student.semester}</td>
                  <td className="border px-4 py-2">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAttendance(studentId, "Present")}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                        disabled={!!markedStatus}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleAttendance(studentId, "Absent")}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                        disabled={!!markedStatus}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                  <td className="border px-4 py-2 font-medium">
                    {markedStatus === "Present" ? (
                      <span className="text-green-600">Present</span>
                    ) : markedStatus === "Absent" ? (
                      <span className="text-red-600">Absent</span>
                    ) : (
                      "Not Marked"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MarkPresent;
