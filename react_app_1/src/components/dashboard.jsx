import { useState, useEffect } from "react";
import EventRegistration from "./EventRegistration";
import RegistrationList from "./RegistrationList";
import "./dashboard.css";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingStudent, setEditingStudent] = useState(null); // the registration being edited, null when adding a new one

  const fetchRegistrations = async () => {
    try {
      setError("");
      const response = await fetch("http://localhost:3000/registrations");
      if (!response.ok) throw new Error("Failed to load registrations");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load registrations");
    } finally {
      setLoading(false);
    }
  };

   const handleDelete = async (student) => {
    if (!window.confirm("Delete the registration for " + student.name + "?")) {
      return; // user clicked Cancel
    }
    try {
      const response = await fetch("http://localhost:3000/registrations/" + student._id, {
        method: "DELETE"
      });
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      // if this student was open in the form, stop editing them
      if (editingStudent && editingStudent._id === student._id) {
        setEditingStudent(null);
      }
      fetchRegistrations(); // reload the table
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the server");
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>University ICT Club Dashboard</h1>
          <p>Register for upcoming events and view students who have registered.</p>
        </div>
        <EventRegistration
          onRegistrationSaved={fetchRegistrations}
          editingStudent={editingStudent}
          onEditDone={() => setEditingStudent(null)}
        />
        {loading ? (
          <div className="dashboard-status">Loading registrations...</div>
        ) : error ? (
          <div className="dashboard-status dashboard-error">{error}</div>
        ) : (
          <RegistrationList students={students} onEdit={setEditingStudent} />
        )}
      </div>
    </div>
  );
}
export default Dashboard;