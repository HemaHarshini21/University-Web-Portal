import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // added password state

  const handleLogin = () => {
    // Simple frontend demo login (to be replaced by backend auth)
    if (email === "student@gmail.com" && password === "student123") {
      localStorage.setItem("token", "student-token");
      localStorage.setItem("role", "student");
      navigate("/student");
    } else if (email === "faculty@gmail.com" && password === "faculty123") {
      localStorage.setItem("token", "faculty-token");
      localStorage.setItem("role", "faculty");
      navigate("/faculty");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login 🔐</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p className="login-hint">
          Demo credentials for now: <br />
          <b>Student:</b> student@gmail.com / student123 <br />
          <b>Faculty:</b> faculty@gmail.com / faculty123
        </p>
      </div>
    </div>
  );
}

export default Login;
