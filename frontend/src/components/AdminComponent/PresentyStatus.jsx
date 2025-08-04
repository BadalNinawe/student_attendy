import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const StudentAttendanceStats = () => {
  const [studentsSummary, setStudentsSummary] = useState([]);
  const reportRef = useRef();

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:8080/api/attendance/getAllAttendece", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        const data = res.data;
        const studentStats = {};

        data.forEach((record) => {
          const student = record.studentId;
          if (!student || !student.userId) return;

          const studentId = student._id;
          const name = student.userId.fullName.trim();
          const branch = student.branch;

          if (!studentStats[studentId]) {
            studentStats[studentId] = {
              name,
              branch,
              present: 0,
              absent: 0,
            };
          }

          if (record.status === "present") {
            studentStats[studentId].present += 1;
          } else if (record.status === "absent") {
            studentStats[studentId].absent += 1;
          }
        });

        const summaryArray = Object.values(studentStats).map((student) => {
          const total = student.present + student.absent;
          const presentPercentage = total
            ? ((student.present / total) * 100).toFixed(2)
            : "0.00";
          const absentPercentage = total
            ? ((student.absent / total) * 100).toFixed(2)
            : "0.00";
          const isDetained = parseFloat(presentPercentage) < 60;

          return {
            ...student,
            totalLectures: total,
            presentPercentage,
            absentPercentage,
            status: isDetained ? "Detained ❌" : "Allowed ✅",
          };
        });

        setStudentsSummary(summaryArray);
      })
      .catch((err) => {
        console.error("Error fetching attendance", err);
      });
  }, []);

  const handlePrint = () => {
    const printContents = reportRef.current.innerHTML;
    const printWindow = window.open("", "", "width=1000,height=800");
    printWindow.document.write(`
      <html>
        <head>
          <title>Student Attendance Invoice</title>
          <style>
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
              font-family: Arial, sans-serif;
            }
            th, td {
              border: 1px solid #000;
              padding: 8px;
              text-align: center;
            }
            th {
              background-color: #f2f2f2;
            }
            h2 {
              text-align: center;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <div
      style={{
        padding: "20px",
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

      <h2>Student Attendance Statistics</h2>
      <button onClick={handlePrint} style={styles.button}>
        🧾 Generate Attendance Report
      </button>

      <div ref={reportRef}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.cell}>Student Name</th>
              <th style={styles.cell}>Branch</th>
              <th style={styles.cell}>Total Lectures</th>
              <th style={styles.cell}>Total Present</th>
              <th style={styles.cell}>Total Absent</th>
              <th style={styles.cell}>Present (%)</th>
              <th style={styles.cell}>Absent (%)</th>
              <th style={styles.cell}>Attendance Status</th>
            </tr>
          </thead>
          <tbody>
            {studentsSummary.map((student, index) => (
              <tr key={index}>
                <td style={styles.cell}>{student.name}</td>
                <td style={styles.cell}>{student.branch}</td>
                <td style={styles.cell}>{student.totalLectures}</td>
                <td style={styles.cell}>{student.present}</td>
                <td style={styles.cell}>{student.absent}</td>
                <td style={{ ...styles.cell, color: "green" }}>
                  {student.presentPercentage}%
                </td>
                <td style={{ ...styles.cell, color: "red" }}>
                  {student.absentPercentage}%
                </td>
                <td
                  style={{
                    ...styles.cell,
                    fontWeight: "bold",
                    color: student.status.includes("Detained")
                      ? "red"
                      : "green",
                  }}
                >
                  {student.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  cell: {
    border: "1px solid #444",
    padding: "10px",
    textAlign: "center",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "1px solid #d1d5db",
    marginTop: "20px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "20px",
  },
};

export default StudentAttendanceStats;
