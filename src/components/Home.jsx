function Home() {
  return (
    <section id="home" className="view-section active">
      <div className="container">

        <div className="hero-centered">
          <h1 className="hero-main-title">
            Hostel Complaint
            <br />
            Management System
          </h1>

          <p className="hero-sub-text">
            Report hostel issues instantly and track complaint status in real time.
          </p>

          <div className="hero-btn-row">
            <a href="#submit-complaint" className="btn-register-main">
              <i className="fa-solid fa-circle-plus"></i>
              Register Complaint
            </a>

            <a href="#login" className="btn-outline-pill">
              Login
            </a>

            <a href="#signup" className="btn-outline-pill">
              Sign Up
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;