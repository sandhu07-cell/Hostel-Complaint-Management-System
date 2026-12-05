function ComplaintForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Your complaint has been submitted successfully!");
    event.target.reset();
  };

  return (
    <section id="submit-complaint" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Submit a Request</span>
          <h2 className="section-title">Lodge a Complaint</h2>
          <p className="section-desc">
            Fill in the details below to report your hostel issue.
          </p>
        </div>

        <div className="glass-card complaint-form-card">
          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="studentName">Student Name</label>
              <input
                type="text"
                id="studentName"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="studentEmail">Email Address</label>
              <input
                type="email"
                id="studentEmail"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="roomNumber">Room Number</label>
              <input
                type="text"
                id="roomNumber"
                placeholder="Example: A-204"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Complaint Category</label>
              <select id="category" required defaultValue="">
                <option value="" disabled>Select a category</option>
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Furniture</option>
                <option>Cleanliness</option>
                <option>Internet</option>
                <option>Other Issues</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="complaintTitle">Complaint Title</label>
              <input
                type="text"
                id="complaintTitle"
                placeholder="Enter a short title"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Complaint Description</label>
              <textarea
                id="description"
                rows="5"
                placeholder="Describe your problem..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-register-main">
              <i className="fa-solid fa-paper-plane"></i>
              Submit Complaint
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default ComplaintForm;