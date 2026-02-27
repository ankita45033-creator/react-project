import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Booking from "./Booking";
import Confirm from "./Confirm";
import Signin from "./Signin";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import "./styles.css";

function App() {

  
  const [data, setData] = useState({
    name: "",
    service: "",
    date: ""
  });

  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/signin"
          element={<Signin />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking data={data} setData={setData} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirm"
          element={
            <ProtectedRoute>
              <Confirm data={data} />
            </ProtectedRoute>
          }
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
