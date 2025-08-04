import React, { useEffect, useState } from "react";
import axios from "axios";

const AttendanceCard = () => {
  const authenticatedUserString = localStorage.getItem("user");
  const authenticatedUser = authenticatedUserString
    ? JSON.parse(authenticatedUserString)
    : null;

  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:8080/api/attendance/getAllAttendece",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const filteredData = response.data.filter(
          (record) => record?.studentId?.userId?._id === authenticatedUser._id
        );

        setAttendanceData(filteredData);
      } catch (err) {
        setError("Failed to fetch attendance data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [authenticatedUser?._id]);

  const attendanceBySubject = React.useMemo(() => {
    const summary = {};

    attendanceData.forEach(({ subject, presentCount, absentCount }) => {
      if (!summary[subject]) {
        summary[subject] = { presentCount: 0, absentCount: 0 };
      }
      summary[subject].presentCount += presentCount;
      summary[subject].absentCount += absentCount;
    });

    Object.keys(summary).forEach((subject) => {
      const { presentCount, absentCount } = summary[subject];
      const total = presentCount + absentCount;
      const percentage = total ? (presentCount / total) * 100 : 0;
      summary[subject].total = total;
      summary[subject].percentage = percentage.toFixed(2);
    });

    return summary;
  }, [attendanceData]);

  const attendanceSortedByDate = [...attendanceData].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const filteredByDate = selectedDate
    ? attendanceSortedByDate.filter((record) => {
        const recordDate = new Date(record.date).toISOString().split("T")[0];
        return recordDate === selectedDate;
      })
    : attendanceSortedByDate;

  if (!authenticatedUser) return <div>Please login to view attendance.</div>;
  if (loading) return <div>Loading attendance...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div
      style={{
        maxHeight: "90vh",
        overflowY: "scroll",
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE and Edge
      }}
    >
      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <div style={styles.container}>
        <h2 style={styles.title}>
          Attendance Dashboard for{" "}
          <span style={styles.name}>{authenticatedUser.fullName}</span>
        </h2>

        {/* Summary Table */}
        <div style={styles.section}>
          <h3>📊 Summary by Subject</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Subject</th>
                <th style={styles.th}>Present</th>
                <th style={styles.th}>Absent</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(attendanceBySubject).map(([subject, data]) => (
                <tr key={subject}>
                  <td style={styles.td}>{subject}</td>
                  <td style={styles.td}>{data.presentCount}</td>
                  <td style={styles.td}>{data.absentCount}</td>
                  <td style={styles.td}>{data.total}</td>
                  <td style={styles.td}>{data.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Filter and Full Data Table */}
        <div style={styles.section}>
          <h3>📅 All Attendance Records</h3>
          <label style={styles.dateLabel}>
            Filter by Date:{" "}
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={styles.dateInput}
            />
          </label>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Subject</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredByDate.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    style={{ textAlign: "center", padding: "1rem" }}
                  >
                    No records found.
                  </td>
                </tr>
              ) : (
                filteredByDate.map((record) => (
                  <tr key={record._id}>
                    <td style={styles.td}>
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td style={styles.td}>{record.subject}</td>
                    <td
                      style={{
                        ...styles.td,
                        color: record.status === "present" ? "green" : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {record.status.toUpperCase()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "1000px",
    margin: "auto",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "26px",
    marginBottom: "1rem",
  },
  name: {
    color: "#2e86de",
    fontWeight: "bold",
  },
  section: {
    marginBottom: "3rem",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "1px solid #ddd",
  },
  th: {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "center",
    backgroundColor: "#f5f5f5",
    fontWeight: "bold",
  },
  td: {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "center",
  },
  dateLabel: {
    display: "block",
    marginBottom: "1rem",
    fontSize: "16px",
  },
  dateInput: {
    padding: "6px 10px",
    fontSize: "14px",
    marginLeft: "8px",
  },
};

export default AttendanceCard;
