// client/src/components/StudentForm.jsx
import { useState, useEffect } from "react";

const empty = { name: "", email: "", course: "" };

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(student ?? empty);

  useEffect(() => {
    setForm(student ?? empty);
  }, [student]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await onSave(form);
    if (saved) setForm(empty);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{student ? "Edit student" : "Add student"}</h2>
      <div className="row">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          placeholder="Course"
        />
        <button type="submit">{student ? "Update" : "Add"}</button>
        {student && (
          <button type="button" className="light" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;