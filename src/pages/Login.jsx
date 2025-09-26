import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Heart } from "lucide-react";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      // Handle login logic here
      console.log("Login form submitted:", formData);
      alert(
        `Welcome back! 🎉\n\nEmail: ${formData.email}\n\nLogin successful! Redirecting to dashboard...`
      );

      // Simulate redirect to home page after successful login
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-content">
          {/* Login Form Section */}
          <div className="login-form-section">
            <div className="login-header">
              <div className="login-logo">
                <Heart className="logo-icon" />
                <span className="logo-text">MatrimonyConnect</span>
              </div>
              <h1 className="login-title">Welcome Back!</h1>
              <p className="login-subtitle">
                Sign in to find your perfect match
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-container">
                  <Mail className="input-icon" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`form-input ${errors.email ? "error" : ""}`}
                  />
                </div>
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-container">
                  <Lock className="input-icon" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`form-input ${errors.password ? "error" : ""}`}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message">{errors.password}</span>
                )}
              </div>

              <div className="form-options">
                <label className="checkbox-container">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="login-button">
                Sign In
              </button>

              <div className="divider">
                <span>or</span>
              </div>

              <div className="social-login">
                <button type="button" className="social-button google">
                  <span>G</span>
                  Continue with Google
                </button>
                <button type="button" className="social-button facebook">
                  <span>f</span>
                  Continue with Facebook
                </button>
              </div>

              <div className="login-footer">
                <p>
                  Don't have an account?{" "}
                  <Link to="/register" className="register-link">
                    Create Account
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Welcome Section */}
          <div className="welcome-section">
            <div className="welcome-content">
              <h2 className="welcome-title">Find Your Soulmate</h2>
              <p className="welcome-description">
                Join millions of people who have found their perfect match on
                MatrimonyConnect. Your journey to happiness starts here.
              </p>
              <div className="welcome-features">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Verified Profiles</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Advanced Matching</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>100% Privacy Protected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
