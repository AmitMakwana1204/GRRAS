import React from "react";
import "./Registration.css";

function Register() {
  function handleRegister(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPassword").value;
    let confirmPass = document.getElementById("confirmPassword").value;

    const successMsg = document.getElementById("regSuccessMessage");
    const errorMsg = document.getElementById("regErrorMessage");

    let isValid = true;

    if (name === "") {
      document.getElementById("nameError").textContent =
        "Enter your full name.";
      isValid = false;
    } else {
      document.getElementById("nameError").textContent = "";
    }

    if (email === "" || !email.includes("@")) {
      document.getElementById("regEmailError").textContent =
        "Enter a valid email.";
      isValid = false;
    } else {
      document.getElementById("regEmailError").textContent = "";
    }

    if (pass.length < 6) {
      document.getElementById("regPasswordError").textContent =
        "Password must be at least 6 characters.";
      isValid = false;
    } else {
      document.getElementById("regPasswordError").textContent = "";
    }

    if (confirmPass !== pass || confirmPass === "") {
      document.getElementById("confirmPasswordError").textContent =
        "Passwords do not match.";
      isValid = false;
    } else {
      document.getElementById("confirmPasswordError").textContent = "";
    }

    if (isValid === true) {
      console.log("Name :", name);
      console.log("Email :", email);

      errorMsg.style.display = "none";
      successMsg.style.display = "block";
      successMsg.textContent = "Registration successful! Welcome, " + name;

      document.getElementById("registrationForm").reset();
    } else {
      successMsg.style.display = "none";
      errorMsg.style.display = "block";
      errorMsg.textContent = "Please fix the errors above.";
    }
  }

  return (
    <div className="registration-container">
      <div className="Registration">
        <h2>Registration Form</h2>

        <form id="registrationForm" onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
            />
            <span className="error" id="nameError"></span>
          </div>

          <div className="form-group">
            <label htmlFor="regEmail">Email</label>
            <input
              type="email"
              id="regEmail"
              placeholder="Example@gmail.com"
            />
            <span className="error" id="regEmailError"></span>
          </div>

          <div className="form-group">
            <label htmlFor="regPassword">Password</label>
            <input
              type="password"
              id="regPassword"
              placeholder="Enter your password"
            />
            <span className="error" id="regPasswordError"></span>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
            />
            <span className="error" id="confirmPasswordError"></span>
          </div>

          <button type="submit">Register</button>

          <div className="success-message" id="regSuccessMessage"></div>
          <div className="error-message" id="regErrorMessage"></div>
        </form>
      </div>
    </div>
  );
}


export default Register;