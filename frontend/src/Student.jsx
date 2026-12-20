import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/students`);
      if (!response.ok) throw new Error("Request failed");
      setStudents(await response.json());
      setError("");
    } catch {
      setError("Could not load students. Is the backend running?");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (event) => {
    event.preventDefault();
    const response = await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        department: department,
        semester: Number(semester),
        password: password,
      }),
    });
    if (response.ok) {
      setName("");
      setDepartment("");
      setSemester("");
      setPassword("");
      loadStudents();
    } else {
      setError("Could not add the student. Check the name and semester.");
    }
  };

  const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/students/${id}`, { method: "DELETE" });
    if (response.ok) loadStudents();
    else setError("Could not delete the student.");
  };

  return (
    <div>
      <h1>Students</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={addStudent}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
        <input type="number" placeholder="Semester" value={semester} onChange={(e) => setSemester(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Add Student</button>
      </form>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.department} - Semester {student.semester}{" "}
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;
