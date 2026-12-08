import React, { useState } from "react";
import { X, UserRound, Building2, Camera, Eye, EyeOff } from "lucide-react";

 function SignupModal({ onClose, onLogin,onSignupSuccess, initialAccountType = "student" }) {
  const [accountType, setAccountType] = useState(initialAccountType);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [error, setError] = useState("");
  // Track whether the password should be visible.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

  // Collect the details entered in the registration form.
  const formData = new FormData(event.currentTarget);
  // Notify App.jsx that registration has been submitted successfully.
  onSignupSuccess?.(accountType, {
  fullName: formData.get("fullName"),
  email: formData.get("email"),
  phone: formData.get("phone"),
  profilePicture,
  institution: formData.get("institution"),
  course: formData.get("course")
});

    console.log("Registration form completed.");
  };

  return (
    <div className="modal-overlay">
      <section className="auth-modal" role="dialog" aria-modal="true">

        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close signup"
        >
          <X size={22} />
        </button>

        <div className="auth-heading">
          <h2>Create Your Campus Hive Account</h2>
          <p>Join Campus Hive and get started.</p>
        </div>

        {/* Account Type */}
        <div className="account-type-options">
          <button
            type="button"
            className={accountType === "student" ? "active" : ""}
            onClick={() => setAccountType("student")}
          >
            <UserRound size={20} />
            Student
          </button>

          <button
            type="button"
            className={accountType === "pm" ? "active" : ""}
            onClick={() => setAccountType("pm")}
          >
            <Building2 size={20} />
            Property Manager
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {/* Profile Picture */}
          <label>
            Profile Picture

            <div className="profile-upload">
              <Camera size={22} />

              <span>
                {profilePicture
                  ? profilePicture.name
                  : "Choose a profile picture"}
              </span>

              <input
                type="file"
                name="profilePicture"
                accept="image/*"
                required
                onChange={(event) =>
                  setProfilePicture(event.target.files[0])
                }
              />
            </div>
          </label>

          {/* Personal Information */}
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </label>

          {/* Student Information */}
          {accountType === "student" && (
            <>
              <label>
                Institution
                <input
                  type="text"
                  name="institution"
                  placeholder="Enter your institution"
                  required
                />
              </label>

              <label>
                Course of Study
                <input
                  type="text"
                  name="course"
                  placeholder="Enter your course"
                  required
                />
              </label>
            </>
          )}

          {/* Password field with show/hide functionality */}
<label>
  Password

  <div className="password-input-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Create a password"
      minLength={8}
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      required
    />

    <button
      type="button"
      className="password-toggle"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  </div>
</label>

          {/* Confirm password field with show/hide functionality */}
<label>
  Confirm Password

  <div className="password-input-wrapper">
    <input
      type={showConfirmPassword ? "text" : "password"}
      name="confirmPassword"
      placeholder="Confirm your password"
      minLength={8}
      value={confirmPassword}
      onChange={(event) => setConfirmPassword(event.target.value)}
      required
    />

    <button
      type="button"
      className="password-toggle"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      aria-label={
        showConfirmPassword ? "Hide password" : "Show password"
      }
    >
      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  </div>
</label>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
          >
            Create {accountType === "student" ? "Student" : "Property Manager"} Account
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onLogin}>
            Log in
          </button>
        </p>

      </section>
    </div>
  );
}

export default SignupModal;
