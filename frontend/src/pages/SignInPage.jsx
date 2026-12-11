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
