import "./Register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      setForm({
        ...form,
        phone: value.replace(/\D/g, "").slice(0, 10),
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };

  const handleSubmit = () => {
    // Required fields
    if (
      !form.fullName ||
      !form.phone ||
      !form.email ||
      !form.password ||
      !form.company ||
      !form.agency
    ) {
      alert("Please fill all required fields.");
      return;
    }

    // Phone Validation
    if (form.phone.length !== 10) {
      alert("Phone number must be exactly 10 digits.");
      return;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/;

    if (!passwordRegex.test(form.password)) {
      alert(
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
      );
      return;
    }

    // Save Registered User
    const userData = {
      name: form.fullName,
      phone: form.phone,
      email: form.email,
      password: form.password,
      company: form.company,
      agency: form.agency,
    };

    // Registered User
    localStorage.setItem("user", JSON.stringify(userData));

    // Current Logged In User
    localStorage.setItem("currentUser", JSON.stringify(userData));

    alert("Registration Successful!");

    navigate("/account");
  };

  return (
    <div className="mobile-container">
      <div className="register-card">

        <h1>
          Create your <br />
          PopX account
        </h1>

        <div className="input-box">
          <label>
            Full Name<span>*</span>
          </label>

          <input
            type="text"
            name="fullName"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <label>
            Phone number<span>*</span>
          </label>

          <input
            type="text"
            name="phone"
            placeholder="9876543210"
            value={form.phone}
            onChange={handleChange}
            maxLength={10}
          />
        </div>

        <div className="input-box">
          <label>
            Email address<span>*</span>
          </label>

          <input
            type="email"
            name="email"
            placeholder="marry@gmail.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <label>
            Password<span>*</span>
          </label>

          <input
            type="password"
            name="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <label>
            Company name<span>*</span>
          </label>

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="agency">
          <h4>
            Are you an Agency?<span>*</span>
          </h4>

          <div className="radio-group">

            <label className="radio-label">
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={form.agency === "Yes"}
                onChange={handleChange}
              />
              <span>Yes</span>
            </label>

            <label className="radio-label">
              <input
                type="radio"
                name="agency"
                value="No"
                checked={form.agency === "No"}
                onChange={handleChange}
              />
              <span>No</span>
            </label>

          </div>
        </div>

        <button
          className="register-btn"
          onClick={handleSubmit}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}

export default Register;