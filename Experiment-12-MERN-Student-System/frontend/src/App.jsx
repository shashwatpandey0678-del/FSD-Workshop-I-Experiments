import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:5000/students'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ rollNo: '', name: '', age: '', branch: '' })
  const [editId, setEditId] = useState(null)

  const loadStudents = async () => {
    const res = await fetch(API)
    setStudents(await res.json())
  }

  useEffect(() => {
    loadStudents()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { ...form, age: Number(form.age) }
    await fetch(editId ? `${API}/${editId}` : API, {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    setForm({ rollNo: '', name: '', age: '', branch: '' })
    setEditId(null)
    loadStudents()
  }

  const editStudent = (student) => {
    setEditId(student._id)
    setForm({ rollNo: student.rollNo, name: student.name, age: student.age, branch: student.branch })
  }

  const deleteStudent = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    loadStudents()
  }

  return (
    <main className="container">
      <h1>Student Management System</h1>
      <p>Manage student records using MERN Stack</p>

      <form onSubmit={handleSubmit}>
        <input placeholder="Roll Number" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required />
        <input placeholder="Student Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input type="number" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
        <input placeholder="Branch" value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })} required />
        <button type="submit">{editId ? 'Update Student' : 'Add Student'}</button>
      </form>

      <h2>Student Records ({students.length})</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Roll No</th><th>Name</th><th>Age</th><th>Branch</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id}>
                <td>{student.rollNo}</td><td>{student.name}</td><td>{student.age}</td><td>{student.branch}</td>
                <td>
                  <button onClick={() => editStudent(student)}>Edit</button>
                  <button className="delete" onClick={() => deleteStudent(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default App