
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function App({ onLogout }) {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    mobile: "",
    aadhar: "",
    gender: "",
    age: "",
  });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // API base URL from environment variable
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  // Fetch all students
  const fetchStudents = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/students`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (editId) {
      await fetch(`${API_URL}/students/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
      setEditId(null);
    } else {
      await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
    }
    setFormData({
      name: "",
      address: "",
      email: "",
      mobile: "",
      aadhar: "",
      gender: "",
      age: "",
    });
    fetchStudents();
  };

  // Delete student
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (window.confirm("Are you sure you want to delete this student?")) {
      await fetch(`${API_URL}/students/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchStudents();
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData(student);
    setEditId(student._id);
  };

  // Filtered students based on search term
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Student Management</h1>
        <button onClick={onLogout} style={{ padding: "8px 18px", background: "#dc3545", color: "#fff", border: "none", borderRadius: 6, fontWeight: 600, cursor: "pointer", fontSize: "1rem", boxShadow: "0 1px 4px #e0eafc" }}>Logout</button>
      </div>


      {/* 🔍 Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} required />
        <input name="aadhar" placeholder="Aadhar" value={formData.aadhar} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required />
        <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
      </form>

      {/* Table */}
      <h2>Student Records</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Aadhar</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.email}</td>
              <td>{s.mobile}</td>
              <td>{s.aadhar}</td>
              <td>{s.gender}</td>
              <td>{s.age}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(s)}>✏ Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(s._id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
     </div>
   );
}

export default App;
