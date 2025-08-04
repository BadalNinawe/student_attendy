import React, { useState } from "react";
import { toast } from "react-toastify";

const PostSchedule = () => {
  const [day, setDay] = useState("");
  const [date, setDate] = useState("");
  const [lectures, setLectures] = useState([
    {
      subjectName: "",
      subjectCode: "",
      teacherName: "",
      startTime: "",
      endTime: "",
      roomNumber: "",
      type: "",
    },
  ]);
  const [showTable, setShowTable] = useState(false);

  const handleLectureChange = (index, field, value) => {
    const updatedLectures = [...lectures];
    updatedLectures[index][field] = value;
    setLectures(updatedLectures);
  };

  const addLecture = () => {
    setLectures([
      ...lectures,
      {
        subjectName: "",
        subjectCode: "",
        teacherName: "",
        startTime: "",
        endTime: "",
        roomNumber: "",
        type: "",
      },
    ]);
  };

  const removeLecture = (index) => {
    const updated = [...lectures];
    updated.splice(index, 1);
    setLectures(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      day,
      date,
      lectures,
    };

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/subject/postSchedule",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to post schedule");
      }

      const result = await response.json();
      toast.success("Schedule posted successfully!");
      console.log(result);
    } catch (error) {
      console.error("Error posting schedule:", error);
      toast.error("Error submitting schedule");
    }
  };

  return (
    <div
      className="p-6 overflow-y-auto max-h-[580px]"
      style={{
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-xl font-semibold">Post Lecture Schedule</h2>

        <div>
          <label>Day:</label>
          <input
            type="text"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="border p-1 ml-2"
            required
          />
        </div>

        <div>
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-1 ml-2"
            required
          />
        </div>

        <h3 className="text-lg mt-4 font-medium">Lectures</h3>

        {lectures.map((lecture, index) => (
          <div key={index} className="border p-3 rounded mb-3 space-y-2">
            <div>
              <label>Subject Name:</label>
              <input
                type="text"
                value={lecture.subjectName}
                onChange={(e) =>
                  handleLectureChange(index, "subjectName", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>Subject Code:</label>
              <input
                type="text"
                value={lecture.subjectCode}
                onChange={(e) =>
                  handleLectureChange(index, "subjectCode", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>Teacher Name:</label>
              <input
                type="text"
                value={lecture.teacherName}
                onChange={(e) =>
                  handleLectureChange(index, "teacherName", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>Start Time:</label>
              <input
                type="time"
                value={lecture.startTime}
                onChange={(e) =>
                  handleLectureChange(index, "startTime", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>End Time:</label>
              <input
                type="time"
                value={lecture.endTime}
                onChange={(e) =>
                  handleLectureChange(index, "endTime", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>Room Number:</label>
              <input
                type="text"
                value={lecture.roomNumber}
                onChange={(e) =>
                  handleLectureChange(index, "roomNumber", e.target.value)
                }
                className="border p-1 ml-2"
                required
              />
            </div>
            <div>
              <label>Type:</label>
              <select
                value={lecture.type}
                onChange={(e) =>
                  handleLectureChange(index, "type", e.target.value)
                }
                className="border p-1 ml-2"
                required
              >
                <option value="">Select</option>
                <option value="Lecture">Lecture</option>
                <option value="Lab">Lab</option>
                <option value="Tutorial">Tutorial</option>
              </select>
            </div>
            {lectures.length > 1 && (
              <button
                type="button"
                onClick={() => removeLecture(index)}
                className="text-red-500 mt-2"
              >
                Remove Lecture
              </button>
            )}
          </div>
        ))}
        <div className="flex flex-row gap-4 mt-6 flex-wrap">
          <button
            type="button"
            onClick={addLecture}
            className="bg-blue-600 text-white px-6 py-2 rounded text-sm w-[180px] h-[40px]"
          >
            Add Lecture
          </button>

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded text-sm w-[180px] h-[40px]"
          >
            Submit Schedule
          </button>

          <button
            type="button"
            onClick={() => setShowTable(!showTable)}
            className="bg-gray-700 text-white px-6 py-2 rounded text-sm w-[180px] h-[40px]"
          >
            {showTable ? "Hide Table" : "Show Table"}
          </button>
        </div>
      </form>

      <div className="mt-6">
        {showTable && (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-2 py-1">
                    Subject Name
                  </th>
                  <th className="border border-gray-300 px-2 py-1">Code</th>
                  <th className="border border-gray-300 px-2 py-1">Teacher</th>
                  <th className="border border-gray-300 px-2 py-1">Start</th>
                  <th className="border border-gray-300 px-2 py-1">End</th>
                  <th className="border border-gray-300 px-2 py-1">Room</th>
                  <th className="border border-gray-300 px-2 py-1">Type</th>
                </tr>
              </thead>
              <tbody>
                {lectures.map((lec, idx) => (
                  <tr key={idx}>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.subjectName}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.subjectCode}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.teacherName}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.startTime}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.endTime}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.roomNumber}
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      {lec.type}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostSchedule;
