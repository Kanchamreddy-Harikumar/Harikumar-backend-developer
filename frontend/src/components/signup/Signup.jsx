import { useState } from "react";
import "../CSS/auth.css";
import { NavLink } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

function Signup() {
  const { navigate } = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      user_id: uuidv4(),
      name,
      email,
      password,
      role,
    };

    try {
      const response = await fetch("http://localhost:5000/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Signup successful");
        setError("");

        setName("");
        setEmail("");
        setPassword("");
        setRole("user");
        navigate("/auth/login");
      } else {
        setError(data.error || "Signup failed");
        setMessage("");
      }
    } catch (err) {
      setError("Server error. Try again.");
      setMessage("");
      console.log(err);
    }
  };

  return (
    <div className="bg-container">
      <form className="form" onSubmit={handleSubmit}>
        <h2 className="heading">Signup</h2>

        <input
          className="input"
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          className="input"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          className="input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <select
          className="input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <br />

        <div className="button-container">
          <button className="submitBtn" type="submit">
            Signup
          </button>

          <p>
            Already have an Account? <NavLink to="/auth/login">Login</NavLink>
          </p>
        </div>

        {message && (
          <p style={{ color: "green", textAlign: "center" }}>{message}</p>
        )}

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      </form>
    </div>
  );
}

export default Signup;
