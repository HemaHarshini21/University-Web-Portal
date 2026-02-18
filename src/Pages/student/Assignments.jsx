import { useState, useEffect } from "react";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [files, setFiles] = useState({});

  useEffect(() => {
    const sampleAssignments = [
      {
        id: 1,
        title: "Programming using C",
        course: "Programming using C",
        dueDate: "2026-02-28",
      },
      {
        id: 2,
        title: "Oops using Java",
        course: "Oops using Java",
        dueDate: "2026-03-05",
      },
      {
        id: 3,
        title: "Python Programming",
        course: "Python Programming",
        dueDate: "2026-03-10",
      },
    ];
    setAssignments(sampleAssignments);
  }, []);

  const handleFileChange = (e, id) => {
    setFiles({ ...files, [id]: e.target.files[0] });
  };

  const handleSubmit = (id) => {
    if (!files[id]) {
      alert("Please select a file before submitting!");
      return;
    }

    const submissions = JSON.parse(localStorage.getItem("submissions") || "[]");

    const assignment = assignments.find((a) => a.id === id);
    const newSub = {
      id: id,
      title: assignment.title,
      course: assignment.course,
      submittedOn: new Date().toISOString().split("T")[0],
      status: "Completed",
      fileName: files[id].name,
      fileURL: URL.createObjectURL(files[id]),
      grade: "",
    };

    const existingIndex = submissions.findIndex((s) => s.id === id);
    if (existingIndex >= 0) submissions[existingIndex] = newSub;
    else submissions.push(newSub);

    localStorage.setItem("submissions", JSON.stringify(submissions));
    alert(`Submitted: ${assignment.title}`);
  };

  return (
    <div className="assignments-container">
      <h2>📝 Assignments</h2>
      <div className="assignment-list">
        {assignments.map((a) => (
          <div key={a.id} className="assignment-card">
            <div className="assignment-header">
              <h3>{a.title}</h3>
              <span className="due-date">Due: {a.dueDate}</span>
            </div>
            <p>Course: {a.course}</p>
            <input type="file" onChange={(e) => handleFileChange(e, a.id)} />
            <button onClick={() => handleSubmit(a.id)}>Submit</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;
