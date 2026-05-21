import { useState } from "react";
import { useNavigate } from "react-router-dom";

import InputField from "../components/InputField";
import Button from "../components/Button";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    navigate("/profile", {
      state: formData,
    });
  };

  return (
    <div className="container">
      <div className="formContainer">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        {/* Full Name */}
        <div className="inputContainer">
          <label>Full Name*</label>

          <input
            type="text"
            placeholder="Marry Doe"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        {/* Phone */}
        <InputField
          label="Phone number*"
          type="number"
          placeholder="9876543210"
        />

        {/* Email */}
        <div className="inputContainer">
          <label>Email address*</label>

          <input
            type="email"
            placeholder="Enter email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <InputField
          label="Password *"
          type="password"
          placeholder="Enter password"
        />

        {/* Company */}
        <InputField
          label="Company name"
          type="text"
          placeholder="Company Name"
        />

        {/* Radio */}
        <div className="radioContainer">
          <p>Are you an Agency?*</p>

          <div className="radioGroup">
            <label>
              <input type="radio" name="agency" defaultChecked />
              Yes
            </label>

            <label>
              <input type="radio" name="agency" />
              No
            </label>
          </div>
        </div>

        {/* Button */}
        <div className="signupBtn">
          <Button
            text="Create Account"
            bgColor="#6C25FF"
            textColor="#fff"
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}

export default Signup;