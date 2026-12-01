import { useState, useEffect } from "react";
import "./EventRegistration.css";

function EventRegistration({ onRegistrationSaved, editingStudent, onEditDone }) {

  const [name, setName] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [email, setEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [clubs, setClubs] = useState([]);
  const [role, setRole] = useState("");
  const [freeTime, setFreeTime] = useState([]);
  const [reason, setReason] = useState("");
  const [skills, setSkills] = useState("");
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // when Edit is clicked in the table, fill the form with that student's details
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setRegNumber(editingStudent.regNumber);
      setEmail(editingStudent.email || "");
      setPhoneNumber(editingStudent.phoneNumber || "");
      setDepartment(editingStudent.department);
      setClubs(editingStudent.clubs || []);
      setRole(editingStudent.role || "");
      setFreeTime(editingStudent.freeTime || []);
      setReason(editingStudent.reason || "");
      setSkills(editingStudent.skills || "");
      setAgree(true);
      setMessage("");
    }
  }, [editingStudent]);

  // empties every field in the form
  const clearForm = () => {
    setName("");
    setEmail("");
    setRegNumber("");
    setPhoneNumber("");
    setDepartment("");
    setClubs([]);
    setRole("");
    setFreeTime([]);
    setReason("");
    setSkills("");
    setAgree(false);
  };

  // stops editing and goes back to an empty form
  const handleCancel = () => {
    clearForm();
    setMessage("");
    onEditDone();
  };

  // adds the club to the list when ticked, removes it when unticked
  const handleClubChange = (e) => {
    if (e.target.checked) {
      if (clubs.length >= 3) {
        setMessage("You can only pick up to 3 clubs");
        return;
      }
      setClubs([...clubs, e.target.value]);
    } else {
      setClubs(clubs.filter((club) => club !== e.target.value));
    }
    setMessage("");
  };

  // adds the time to the list when ticked, removes it when unticked
  const handleFreeTimeChange = (e) => {
    if (e.target.checked) {
      setFreeTime([...freeTime, e.target.value]);
    } else {
      setFreeTime(freeTime.filter((time) => time !== e.target.value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (clubs.length === 0) {
      setMessage("Please pick at least one club");
      return;
    }

    setSaving(true);

    // new registration: send everything with POST
    let url = "http://localhost:3000/registrations";
    let method = "POST";
    let studentData = {
      name,
      regNumber,
      email,
      phoneNumber,
      department,
      clubs,
      role,
      freeTime,
      reason,
      skills
    };

    // editing: send only the fields that are allowed to change with PUT
    if (editingStudent) {
      url = "http://localhost:3000/registrations/" + editingStudent._id;
      method = "PUT";
      studentData = { department, clubs, role };
    }

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
        clearForm();
        onRegistrationSaved();
        if (editingStudent) {
          onEditDone();
        }
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the server");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="registration-card">

      <h2>USIU-A Clubs Registration</h2>
      <h1>{editingStudent ? "Edit your registration" : "Choose the clubs you want to join"}</h1>
      <p className="registration-description">
        {editingStudent
          ? "You can change your faculty, clubs and role. The other details cannot be changed."
          : "Complete the form to Join a Club."}
      </p>

      <form className="registration-form" onSubmit={handleSubmit}>

      <div className="student_details">
        <h2> Your details</h2>
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input id="studentName" type="text" value={name}
            onChange={(e) => setName(e.target.value)} disabled={editingStudent !== null} required />
        </div>

        <div className="form-group">
          <label htmlFor="regNumber">Student ID</label>
          <input id="regNumber" type="text" value={regNumber}
            onChange={(e) => setRegNumber(e.target.value)} disabled={editingStudent !== null} required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} disabled={editingStudent !== null} required />
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Tel. Number</label>
          <input id="phoneNumber" type="tel" value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)} disabled={editingStudent !== null} required />
        </div>


        <div className="form-group">
          <label htmlFor="department">Faculty</label>
          <select id="department" value={department}
            onChange={(e) => setDepartment(e.target.value)} required>
            <option value="">Select Department</option>
            <option value="SST">School of Science & Technology</option>
            <option value="CSOB">Chandaria School of Business</option>
            <option value="SHSS">School of Humanities & Social Sciences</option>
            <option value="SPHS">School of Pharmacy & Health Science</option>
            <option value="SCCCA">School of Communications, Cinematics & Creative Arts </option>

          </select>
        </div>

        </div>

       <div className="club_details">
        <h2> Pick Your Club</h2>
        <p>Select up to 3 clubs</p>
        <div className="form-group">

          <input id="google_club" type="checkbox" value="Google Developer Student Club"
          checked={clubs.includes("Google Developer Student Club")} onChange={handleClubChange}/>
          <label htmlFor="google_club"> Google developer student Club</label>

          <input id="biz_club" type="checkbox" value="Business Club"
          checked={clubs.includes("Business Club")} onChange={handleClubChange}/>
          <label htmlFor="biz_club"> Business Club</label>

          <input id="drama_club" type="checkbox" value="Drama & Theatre Club"
          checked={clubs.includes("Drama & Theatre Club")} onChange={handleClubChange}/>
          <label htmlFor="drama_club"> Drama & Theatre Club</label>

          <input id="basketball_club" type="checkbox" value="Basketball Club"
          checked={clubs.includes("Basketball Club")} onChange={handleClubChange}/>
          <label htmlFor="basketball_club"> Basketball Club</label>

          <input id="tennis_club" type="checkbox" value="Table Tennis Club"
          checked={clubs.includes("Table Tennis Club")} onChange={handleClubChange}/>
          <label htmlFor="tennis_club"> Table tennis Club</label>

          <input id="app_club" type="checkbox" value="Appfactory Club"
          checked={clubs.includes("Appfactory Club")} onChange={handleClubChange}/>
          <label htmlFor="app_club"> Appfactory Club</label>

          <input id="music_club" type="checkbox" value="Music Club"
          checked={clubs.includes("Music Club")} onChange={handleClubChange}/>
          <label htmlFor="music_club"> Music Club</label>

          <input id="hockey_club" type="checkbox" value="Hockey Club"
          checked={clubs.includes("Hockey Club")} onChange={handleClubChange}/>
          <label htmlFor="hockey_club"> Hockey Club</label>

          <input id="martial_club" type="checkbox" value="Martial Arts Club"
          checked={clubs.includes("Martial Arts Club")} onChange={handleClubChange}/>
          <label htmlFor="martial_club">Martial Arts Club</label>

        </div>
        </div>

        <div className="other_details">
          <h2>How you’d like to take part </h2>

          <div>
          <p> Preferred role </p>

          <input id="role_member" type="radio" name="role" value="Member"
          checked={role === "Member"} onChange={(e) => setRole(e.target.value)} required/>
          <label htmlFor="role_member"> Member </label>

          <input id="role_volunteer" type="radio" name="role" value="Volunteer"
          checked={role === "Volunteer"} onChange={(e) => setRole(e.target.value)}/>
          <label htmlFor="role_volunteer"> Volunteer</label>

          <input id="role_leadership" type="radio" name="role" value="Leadership"
          checked={role === "Leadership"} onChange={(e) => setRole(e.target.value)}/>
          <label htmlFor="role_leadership"> Leadership </label>
          </div>

          <div>
          <p>When are you usually free?</p>
          <input id="free_evenings" type="checkbox" value="Weekday Evenings"
          checked={freeTime.includes("Weekday Evenings")} onChange={handleFreeTimeChange} disabled={editingStudent !== null}/>
          <label htmlFor="free_evenings"> Weekday Evenings</label>

          <input id="free_lunch" type="checkbox" value="Lunch Breaks"
          checked={freeTime.includes("Lunch Breaks")} onChange={handleFreeTimeChange} disabled={editingStudent !== null}/>
          <label htmlFor="free_lunch"> Lunch Breaks</label>

          <input id="free_weekends" type="checkbox" value="Weekends"
          checked={freeTime.includes("Weekends")} onChange={handleFreeTimeChange} disabled={editingStudent !== null}/>
          <label htmlFor="free_weekends"> Weekends</label>

          <input id="free_flexible" type="checkbox" value="Flexible"
          checked={freeTime.includes("Flexible")} onChange={handleFreeTimeChange} disabled={editingStudent !== null}/>
          <label htmlFor="free_flexible"> Flexible</label>
          </div>


          <div>
          <label htmlFor="reason"> Why do you want to Join?</label>
          <input id="reason" type="text" value={reason} placeholder="Tell club Leaders what you hope to learn or contribute"
          onChange={(e) => setReason(e.target.value)} disabled={editingStudent !== null} required/>

          <label htmlFor="skills"> What Skills or Experience do you have?(Optional)</label>
          <input id="skills" type="text" value={skills} placeholder="E.g. Photography, Event Planning, Coding skills etc."
          onChange={(e) => setSkills(e.target.value)} disabled={editingStudent !== null}/>
          </div>


          <div>
          <input id="agree" type="checkbox" checked={agree}  onChange={(e) => setAgree(e.target.checked)} disabled={editingStudent !== null} required/>
          <label htmlFor="agree"> I agree to follow each club’s constitution and the university’s student code of conduct </label>
          </div>

        </div>

        <div className="form-actions">
          <button className="submit-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingStudent ? "Save Changes" : "Submit Registration"}
          </button>

          {editingStudent && (
            <button className="cancel-button" type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
      {message && <p className="registration-message">{message}</p>}
    </div>
  );
}
export default EventRegistration;