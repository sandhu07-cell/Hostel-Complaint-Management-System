function StudentDashboard() {
  return (
    <section id="student-dashboard" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Student Portal</span>
          <h2 className="section-title">Student Dashboard</h2>
          <p className="section-desc">
            View and manage your submitted hostel complaints.
          </p>
        </div>

        <div className="dashboard-stats">

          <div className="glass-card stat-card">
            <i className="fa-solid fa-clipboard-list"></i>
            <h3>0</h3>
            <p>Total Complaints</p>
          </div>

          <div className="glass-card stat-card">
            <i className="fa-solid fa-clock"></i>
            <h3>0</h3>
            <p>Pending</p>
          </div>

          <div className="glass-card stat-card">
            <i className="fa-solid fa-check-circle"></i>
            <h3>0</h3>
            <p>Resolved</p>
          </div>

        </div>

        <div className="glass-card dashboard-table-card">
          <h3>My Complaints</h3>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Category</th>
                  <th>Complaint</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td colSpan="4">No complaints submitted yet.</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </section>
  );
}

export default StudentDashboard;