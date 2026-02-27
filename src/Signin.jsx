import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function Signin() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const user = { name, email, password };
    try {
      localStorage.setItem("user", JSON.stringify(user));
     
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("currentUser", email);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Could not save account.");
    }
  }

  return (
    <div className="box">
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Signin;
