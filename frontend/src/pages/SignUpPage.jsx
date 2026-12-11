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


