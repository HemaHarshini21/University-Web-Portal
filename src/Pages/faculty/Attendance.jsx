import { useState } from "react";

function Attendance() {
  const students = ["Rahul", "Priya", "Arun", "Sneha"];

  // Store attendance per date
  const [attendanceByDate, setAttendanceByDate] = useState({});
  const [selectedDate, setSelectedDate] = useState("");

  const markAttendance = (name, status) => {
    if (!selectedDate) {
      alert("Please select a date first!");
      return;
    }

    const dateAttendance = attendanceByDate[selectedDate] || {};
    const updatedDateAttendance = { ...dateAttendance, [name]: status };
    setAttendanceByDate({
      ...attendanceByDate,
      [selectedDate]: updatedDateAttendance,
    });
  };

  const currentAttendance = attendanceByDate[selectedDate] || {};

  // Calculate summary
  const totalPresent = Object.values(currentAttendance).filter(
    (s) => s === "Present",
  ).length;
  const totalAbsent = Object.values(currentAttendance).filter(
    (s) => s === "Absent",
  ).length;

  return (
    <div className="page">
      <h2>📝 Mark Attendance</h2>

      {/* Date Selector */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Select Date:{" "}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </label>
      </div>

      {/* Attendance Cards */}
      {students.map((student) => (
        <div
          key={student}
          style={{
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "12px",
            backgroundColor: "#f4f6f9",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{student}</h3>
          <button
            style={{
              backgroundColor:
                currentAttendance[student] === "Present"
                  ? "#4CAF50"
                  : "#008CBA",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => markAttendance(student, "Present")}
          >
            Present
          </button>

          <button
            style={{
              marginLeft: "10px",
              backgroundColor:
                currentAttendance[student] === "Absent" ? "#FF4C4C" : "#f44336",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => markAttendance(student, "Absent")}
          >
            Absent
          </button>

          <p style={{ marginTop: "10px" }}>
            Status: {currentAttendance[student] || "Not Marked"}
          </p>
        </div>
      ))}

      {/* Summary */}
      {selectedDate && (
        <div style={{ marginTop: "30px" }}>
          <h3>📅 Attendance Summary for {selectedDate}</h3>
          <p>Present: {totalPresent}</p>
          <p>Absent: {totalAbsent}</p>
        </div>
      )}
    </div>
  );
}

export default Attendance;
