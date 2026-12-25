import React from "react";
import "./Login.css";

function Login() {
  function handleLogin(e) {
    e.preventDefault();

    let Email1 = "makwanaamit985@gmail.com";
    let Password1 = "123456";

    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value;

    let isValid = true;

    if (email === "" || !email.includes("@")) {
      document.getElementById("emailError").innerHTML = "Enter a valid email.";
      isValid = false;
    } else {
      document.getElementById("emailError").innerHTML = "";
    }

    if (pass.length < 6) {
      document.getElementById("passwordError").innerHTML =
        "Password must be at least 6 characters.";
      isValid = false;
    } else {
      document.getElementById("passwordError").innerHTML = "";
    }

    if (isValid === true && email === Email1 && pass === Password1) {
      console.log("Email :", email);
      console.log("Password :", pass);

      const successMsg = document.getElementById("successMessage");
      successMsg.style.display = "block";
      successMsg.innerHTML = "Login successful! Welcome back, " + email;
      successMsg.style.display = "block";

      document.getElementById("loginForm").reset();
    }
    else {
        const successMsg = document.getElementById("successMessage");
        successMsg.style.display = "none";

        const errorMsg = document.getElementById("errorMessage");
        errorMsg.style.display = "block";
        errorMsg.innerHTML = "Invalid email or password.";
    }
  }

  return (
    <div className="login-container">
      <div className="Login">
        <h2>Login Form</h2>

        <form id="loginForm" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Example@gmail.com"
            />
            <span className="error" id="emailError"></span>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
            />
            <span className="error" id="passwordError"></span>
          </div>

          <button type="submit">Login</button>

          <div className="success-message" id="successMessage"></div>
          <div className="error-message" id="errorMessage"></div>
        </form>
      </div>
    </div>
  );
}

export default Login;