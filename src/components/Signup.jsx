function Signup() {
  const handleSignup = (event) => {
    event.preventDefault();

    const name = event.target.name.value;

    alert(`Welcome to HostelHub, ${name}!`);
  };

  return (
    <section id="signup" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Join HostelHub</span>
          <h2 className="section-title">Create Account</h2>
          <p className="section-desc">
            Register to start managing your hostel complaints.
          </p>
        </div>

        <div className="glass-card auth-card">
          <form onSubmit={handleSignup}>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signupEmail">Email Address</label>
              <input
                type="email"
                id="signupEmail"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signupPassword">Password</label>
              <input
                type="password"
                id="signupPassword"
                name="password"
                placeholder="Create a password"
                minLength="6"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                minLength="6"
                required
              />
            </div>

            <button type="submit" className="btn-register-main">
              <i className="fa-solid fa-user-plus"></i>
              Create Account
            </button>

            <p className="auth-switch">
              Already have an account? <a href="#login">Sign In</a>
            </p>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Signup;