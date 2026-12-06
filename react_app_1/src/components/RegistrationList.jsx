
import "./RegistrationList.css";

function RegistrationList({ students, onEdit, onDelete }) {
    return (
        <div className="registration-list-card">
            <h2>Registered Students</h2>

            <p className="registration-list-description">
                Below are the students registered for university ICT events.
            </p>

            {students.length === 0 ? (
                <p className="empty-message">
                    No registrations found.
                </p>
            ) : (
                <div className="table-container">
                    <table className="registration-table">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Faculty</th>
                                <th>E-mail</th>
                                <th>Clubs Selected</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map((student) => (
                                <tr key={student._id}>
                                    <td>{student.name}</td>

                                    <td>{student.department}</td>

                                    <td>{student.email}</td>

                                    <td>
                                        {Array.isArray(student.clubs)
                                            ? student.clubs.join(", ")
                                            : ""}
                                    </td>

                                    <td>{student.role}</td>

                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="edit-button"
                                                type="button"
                                                onClick={() => {
                                                    onEdit(student);
                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: "smooth"
                                                    });
                                                }}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-button"
                                                type="button"
                                                onClick={() => onDelete(student)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default RegistrationList;
