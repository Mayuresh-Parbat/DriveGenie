import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function SignUpPage() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Account UI is ready. Next, we will connect secure email OTP verification."
    );
  };

  return (
    <main className="auth-page">
      <section className="auth-layout">
        <div className="auth-showcase">
          <p className="auth-eyebrow">DRIVEGENIE MEMBERSHIP</p>
          <h1>
            Your next car,
            <span> intelligently chosen.</span>
          </h1>
                    <p>
            Create an account to save luxury cars, manage your wishlist, and
            receive tailored vehicle recommendations.
          </p>

          <div className="auth-benefits">
            <div>
              <span>♡</span>
              <p>Save your favourite cars</p>
            </div>

            <div>
              <span>⚖</span>
              <p>Compare premium vehicles</p>
            </div>

            <div>
              <span>✦</span>
              <p>Get personal recommendations</p>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="auth-eyebrow">CREATE ACCOUNT</p>
            <h2>Join DriveGenie</h2>
            <p>Create your personal car discovery profile.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </label>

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
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
              />
            </label>

            <label>
              Confirm Password
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
            </label>
            
            {message && <p className="auth-message">{message}</p>}

            <button className="auth-submit-btn" type="submit">
              Create Account
            </button>
          </form>

          <p className="auth-switch-text">
            Already have an account? <Link to="/signin">Sign In</Link>
          </p>

          <button className="auth-back-link" onClick={() => navigate("/")}>
            ← Back to DriveGenie
          </button>
        </div>
      </section>
    </main>
  );
}

export default SignUpPage;


