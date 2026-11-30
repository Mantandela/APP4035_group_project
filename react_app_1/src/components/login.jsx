import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "./signup.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState(""); // for capturing the error message
  const navigate = useNavigate(); // allows us to be pushed to a view after validatng username and password.

  async function handleLogin(e) {   // stops the form from re-loading the page
    e.preventDefault();
    setMessage("");
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (response.ok) {
        navigate("/dashboard", {
          state: { name: data.name, username: data.username },
          replace: true
        });
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Login failed: " + error.message);
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input type="text" value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username" required />
          <label>Password</label>
          <input type="password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password" required />
          <button type="submit" className="signup-btn">Login</button>
        </form>
        <p style={{ color: "red" }}>{message}</p>
        <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}

export default Login;