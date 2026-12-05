function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          <div className="footer-brand">
            <h2>
              <i className="fa-solid fa-building-user"></i> HostelHub
            </h2>

            <p>
              Making hostel complaint management simple,
              transparent and efficient.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#submit-complaint">Lodge Complaint</a>
            <a href="#track-status">Track Ticket</a>
          </div>

          <div className="footer-links">
            <h3>Account</h3>
            <a href="#login">Sign In</a>
            <a href="#signup">Sign Up</a>
            <a href="#student-dashboard">Student Portal</a>
            <a href="#admin-dashboard">Admin Portal</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} HostelHub. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;