// client/src/components/StudentList.jsx
function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="card muted">No students yet. Add the first one.</p>;
  }
  return (
    <div className="card">
      <h2>Students ({students.length})</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Course</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button className="light" onClick={() => onEdit(s)}>Edit</button>
                <button className="danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default StudentList;