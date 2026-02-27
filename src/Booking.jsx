import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Booking({ data, setData }) {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = async () => {

    if (!data.name || !data.service || !data.date) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    // simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1400));

    // pick a doctor based on service
    const doctors = {
      "General Physician": ["Dr. A. Kumar", "Dr. S. Mehta"],
      Pediatrician: ["Dr. R. Sharma", "Dr. L. Rao"],
      Cardiologist: ["Dr. N. Bhatia", "Dr. P. Singh"],
      Dermatologist: ["Dr. M. Iyer"],
      Orthopedic: ["Dr. V. Patel"],
      Dentist: ["Dr. K. Gupta"],
      Neurologist: ["Dr. T. Roy"],
      Gynecologist: ["Dr. H. Khan"],
      Ophthalmologist: ["Dr. Y. Das"],
      "ENT Specialist": ["Dr. O. Verma"]
    };

    const times = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

    const pool = doctors[data.service] || ["Dr. Clinic"];
    const assignedDoctor = pool[Math.floor(Math.random() * pool.length)];
    const assignedTime = times[Math.floor(Math.random() * times.length)];

    // update shared data with assigned doctor and time
    setData({ ...data, assignedDoctor, assignedTime });

    setLoading(false);

    navigate("/confirm");
  };


  // prefill name from signed-in user if available
  useEffect(() => {
    if (!data.name) {
      const raw = localStorage.getItem("user");
      if (raw) {
        try {
          const u = JSON.parse(raw);
          if (u && u.name) setData({ ...data, name: u.name });
        } catch (e) {
          // ignore
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="box">

      <h2>Enter Details</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        onChange={handleChange}
      />

    <select name="service" onChange={handleChange}>
  <option value="">Select Doctor</option>
  <option>General Physician</option>
  <option>Pediatrician</option>
  <option>Cardiologist</option>
  <option>Dermatologist</option>
  <option>Orthopedic</option>
  <option>Dentist</option>
  <option>Neurologist</option>
  <option>Gynecologist</option>
  <option>Ophthalmologist</option>
  <option>ENT Specialist</option>
</select>
      <input
        type="date"
        name="date"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {loading ? "Processing..." : "Book Appointment"}
      </button>

    </div>
  );
}

export default Booking;