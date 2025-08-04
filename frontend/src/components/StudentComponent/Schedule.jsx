import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Box,
  TextField,
} from "@mui/material";

const Schedule = () => {
  const [scheduleData, setScheduleData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const token = localStorage.getItem("token");

  const fetchScheduleByDate = async (date) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8080/api/subject/getScheduleByDate/${date}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setScheduleData(response.data);
    } catch (error) {
      console.error("Failed to fetch schedule:", error);
      setScheduleData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScheduleByDate(selectedDate);
  }, [selectedDate]);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Lecture Schedule by Date
      </Typography>

      <Box sx={{ mb: 4, textAlign: "center" }}>
        <TextField
          label="Select Date"
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          InputLabelProps={{
            shrink: true,
          }}
        />
      </Box>

      {loading ? (
        <Box textAlign="center" mt={4}>
          <CircularProgress />
          <Typography variant="body1" mt={2}>
            Loading schedule...
          </Typography>
        </Box>
      ) : scheduleData ? (
        <Box>
          <Typography variant="h6" gutterBottom>
            {scheduleData.day} –{" "}
            {new Date(scheduleData.date).toLocaleDateString("en-GB")}
          </Typography>

          <TableContainer component={Paper} elevation={3}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#1976d2" }}>
                  <TableCell sx={{ color: "#fff" }}>#</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Subject</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Code</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Teacher</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Time</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Room</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Type</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {scheduleData.lectures.map((lecture, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>{lecture.subjectName}</TableCell>
                    <TableCell>{lecture.subjectCode}</TableCell>
                    <TableCell>{lecture.teacherName}</TableCell>
                    <TableCell>
                      {lecture.startTime} - {lecture.endTime}
                    </TableCell>
                    <TableCell>{lecture.roomNumber}</TableCell>
                    <TableCell>{lecture.type}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      ) : (
        <Typography align="center" color="text.secondary">
          No schedule found for {selectedDate}.
        </Typography>
      )}
    </Container>
  );
};

export default Schedule;
