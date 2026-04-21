import { useState } from "react";
import "../CSS/auth.css";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Login successful");
        setError("");
        localStorage.setItem("token", data.token);
        console.log(data.token);
        navigate("/home");
      } else {
        setError(data.error || "Login failed");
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
        <h2 className="heading">Login</h2>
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
        <div className="button-container">
          <button className="submitBtn" type="submit">
            Login
          </button>
          <p>
            Don't have an Account?<NavLink to="/auth/signup">Sign Up</NavLink>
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

export default Login;
