import { useState, useEffect } from "react";
import EventRegistration from "./EventRegistration";
import RegistrationList from "./RegistrationList";
import "./dashboard.css";

function Dashboard() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingStudent, setEditingStudent] = useState(null);

    // Fetch registrations from the backend
    const fetchRegistrations = async () => {
        try {
            setError("");

            const response = await fetch(
                "http://localhost:3000/registrations"
            );

            if (!response.ok) {
                throw new Error("Failed to load registrations");
            }

            const data = await response.json();
            setStudents(data);

        } catch (error) {
            console.error("Fetch error:", error);
            setError("Unable to load registrations");

        } finally {
            setLoading(false);
        }
    };

    // Delete a registration
    const handleDelete = async (student) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete the registration for ${student.name}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/registrations/${student._id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to delete registration");
                return;
            }

            // Stop editing if the deleted student was being edited
            if (editingStudent?._id === student._id) {
                setEditingStudent(null);
            }

            // Refresh the registration list
            await fetchRegistrations();

            alert(data.message || "Registration deleted successfully");

        } catch (error) {
            console.error("Delete error:", error);
            alert("Unable to connect to the server. Please try again.");
        }
    };

    // Load registrations when the Dashboard opens
    useEffect(() => {
        fetchRegistrations();
    }, []);

    return (
        <div className="dashboard">
            <div className="dashboard-container">

                <div className="dashboard-header">
                    <h1>University ICT Club Dashboard</h1>
                    <p>
                        Register for upcoming events and view students
                        who have registered.
                    </p>
                </div>

                <EventRegistration
                    onRegistrationSaved={fetchRegistrations}
                    editingStudent={editingStudent}
                    onEditDone={() => setEditingStudent(null)}
                />

                {loading ? (
                    <div className="dashboard-status">
                        Loading registrations...
                    </div>
                ) : error ? (
                    <div className="dashboard-status dashboard-error">
                        {error}
                    </div>
                ) : (
                    <RegistrationList
                        students={students}
                        onEdit={setEditingStudent}
                        onDelete={handleDelete}
                    />
                )}

            </div>
        </div>
    );
}

export default Dashboard;