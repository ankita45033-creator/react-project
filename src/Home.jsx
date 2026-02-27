import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  useEffect(() => {
    const syncAuth = () => {
      setLoggedIn(localStorage.getItem("loggedIn") === "true");
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("focus", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("focus", syncAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    setLoggedIn(false);
  };

  return (
    <div className="box">
      <h1>Appointment Booking</h1>
      <p>My Appointment App</p>
      {!loggedIn ? (
        <>
          <p className="subtext">Please log in or sign up to continue.</p>
          <button onClick={() => navigate("/signin")}>Sign Up</button>
          <button onClick={() => navigate("/login")}>Log In</button>
        </>
      ) : (
        <>
          <p className="subtext">You are logged in. Continue to booking.</p>
          <button onClick={() => navigate("/booking")}>Start Booking</button>
          <button className="secondary-btn" onClick={handleLogout}>
            Log Out
          </button>
        </>
      )}
    </div>
  );
}

export default Home;
