
import { useState } from "react";
import { X, UserRound, Building2 } from "lucide-react";

function LoginModal({ onClose, onSignup }) {
  const [accountType, setAccountType] = useState("student");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Login account:", accountType);
  };

  return (
    <div className="modal-overlay">
      <section className="auth-modal" role="dialog" aria-modal="true">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close login"
        >
          <X size={22} />
        </button>

        <div className="auth-heading">
          <h2>Welcome Back!</h2>
          <p>Log in to continue to Campus Hive.</p>
        </div>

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
          <label>
            Email address
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
          >
            Log in
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onSignup}>
            Sign up
          </button>
        </p>
      </section>
    </div>
  );
}

export default LoginModal;
