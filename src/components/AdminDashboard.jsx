function AdminDashboard() {
  return (
    <section id="admin-dashboard" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Administration</span>
          <h2 className="section-title">Admin Dashboard</h2>
          <p className="section-desc">
            Manage hostel complaints and monitor their progress.
          </p>
        </div>

        <div className="dashboard-stats">

          <div className="glass-card stat-card">
            <i className="fa-solid fa-clipboard-list"></i>
            <h3>0</h3>
            <p>Total Complaints</p>
          </div>

          <div className="glass-card stat-card">
            <i className="fa-solid fa-hourglass-half"></i>
            <h3>0</h3>
            <p>Pending Complaints</p>
          </div>

          <div className="glass-card stat-card">
            <i className="fa-solid fa-check-circle"></i>
            <h3>0</h3>
            <p>Resolved Complaints</p>
          </div>

        </div>

        <div className="glass-card dashboard-table-card">
          <h3>All Complaints</h3>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Student</th>
                  <th>Category</th>
                  <th>Complaint</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td colSpan="6">No complaints available.</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;