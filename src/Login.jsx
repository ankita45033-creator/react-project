import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const raw = localStorage.getItem("user");
    if (!raw) {
      setError("No account found. Please sign up first.");
      return;
    }

    try {
      const user = JSON.parse(raw);
      if (user.email === email && user.password === password) {
        setError("");
       
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("currentUser", user.email || "");
        navigate("/");
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      console.error(err);
      setError("Could not read stored account.");
    }
  }

  return (
    <div className="box">
      <h1>Log In</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div style={{ color: "#ffb4a2", marginTop: 8 }}>{error}</div>}

        <button type="submit">Log In</button>
      </form>
    </div>
  );
}

export default Login;
