function Confirm({ data }) {

  return (
    <div className="box">

      <h2>Booking Confirmed</h2>

      <p><b>Name:</b> {data.name}</p>
      <p><b>Service:</b> {data.service}</p>
      <p><b>Date:</b> {data.date}</p>
      <p><b>Assigned Doctor:</b> {data.assignedDoctor || "TBA"}</p>
      <p><b>Time:</b> {data.assignedTime || "TBA"}</p>

    </div>
  );
}

export default Confirm;