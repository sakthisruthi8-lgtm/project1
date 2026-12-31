// client/src/App.jsx
import { useEffect, useState } from "react";
import api from "./api";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null); // the student we edit, or null
  const [error, setError] = useState("");
  const load = async () => {
    const res = await api.get("/students");
    setStudents(res.data);
  };
  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);
  // Used for both add and edit. Returns true when it worked.
  const saveStudent = async (form) => {
    try {
      if (editing) await api.put(`/students/${editing._id}`, form);
      else await api.post("/students", form);
      setError("");
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };
  const deleteStudent = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    try {
      await api.delete(`/students/${student._id}`);
      setError("");
      if (editing?._id === student._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div className="app">
      <h1>Student Manager</h1>
      <StudentForm
        key={editing?._id ?? "new"}
        student={editing}
        onSave={saveStudent}
        onCancel={() => setEditing(null)}
      />
      {error && <p className="error">{error}</p>}
      <StudentList students={students} onEdit={setEditing} onDelete={deleteStudent} />
    </div>
  );
}
export default App;