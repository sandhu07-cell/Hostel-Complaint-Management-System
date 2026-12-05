function TrackTicket() {
  const handleTrack = (event) => {
    event.preventDefault();

    const ticketId = document.getElementById("ticketId").value;

    alert(`Searching for ticket: ${ticketId}\nTicket tracking will be connected to complaint records next.`);
  };

  return (
    <section id="track-status" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Complaint Tracking</span>
          <h2 className="section-title">Track Your Ticket</h2>
          <p className="section-desc">
            Enter your ticket ID to check the status of your complaint.
          </p>
        </div>

        <div className="glass-card tracking-card">
          <form onSubmit={handleTrack}>

            <div className="form-group">
              <label htmlFor="ticketId">Ticket ID</label>

              <input
                type="text"
                id="ticketId"
                placeholder="Example: HCMS-2026-1234"
                required
              />
            </div>

            <button type="submit" className="btn-register-main">
              <i className="fa-solid fa-magnifying-glass"></i>
              Track Complaint
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default TrackTicket;