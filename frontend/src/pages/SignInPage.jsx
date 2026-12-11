import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function SignInPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  
  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(
      "Sign-in UI is ready. Next, we will connect secure email OTP authentication."
    );
  };

  return (
    <main className="auth-page">
      <section className="auth-layout">
        <div className="auth-showcase">
          <p className="auth-eyebrow">WELCOME BACK</p>
          <h1>
            Continue your
            <span> car journey.</span>
          </h1>

          <p>
            Sign in to access your saved cars, comparisons, and personalised
            DriveGenie experience.
          </p>

          <div className="auth-stats">
            <div>
              <strong>Premium</strong>
              <span>car discovery</span>
            </div>
            
            <div>
              <strong>Smart</strong>
              <span>recommendations</span>
            </div>

            <div>
              <strong>Secure</strong>
              <span>account access</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="auth-eyebrow">SIGN IN</p>
            <h2>Welcome back</h2>
            <p>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Email Address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>
            
            <label>
              Password
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>

            {message && <p className="auth-message">{message}</p>}

            <button className="auth-submit-btn" type="submit">
              Sign In Securely
            </button>
          </form>

          <p className="auth-switch-text">
            New to DriveGenie? <Link to="/signup">Create an account</Link>
          </p>

          <button className="auth-back-link" onClick={() => navigate("/")}>
            ← Back to DriveGenie
          </button>
        </div>
      </section>
    </main>
  );
}

export default SignInPage;
