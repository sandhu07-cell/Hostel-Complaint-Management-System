function Login() {
  const handleLogin = (event) => {
    event.preventDefault();

    const email = event.target.email.value;

    alert(`Login form submitted for: ${email}`);
  };

  return (
    <section id="login" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Welcome Back</span>
          <h2 className="section-title">Sign In</h2>
          <p className="section-desc">
            Login to access your HostelHub account.
          </p>
        </div>

        <div className="glass-card auth-card">
          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="btn-register-main">
              <i className="fa-solid fa-right-to-bracket"></i>
              Login
            </button>

            <p className="auth-switch">
              Don't have an account? <a href="#signup">Sign Up</a>
            </p>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Login;