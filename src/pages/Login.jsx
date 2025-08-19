import React, { useEffect } from 'react'
import { script } from '../utils/script'
import { useNavigate } from 'react-router-dom';

const Login = () => {
     const navigate = useNavigate();
  useEffect(() => {
    script();
  }, []);

  return (
    <div>
      <div className="animated-bg">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* Main Container */}
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="login-container fade-in">
          {/* Logo */}
          <div className="logo-glow w-20 h-20 rounded-2xl flex items-center justify-center slide-in">
            <span className="text-black font-bold text-2xl">EP</span>
          </div>

          {/* Header */}
          <div className="text-center mb-12 fade-in">
            <h1 className="text-4xl font-bold text-white mb-4">
              Admin Portal
            </h1>
            <p className="text-lg" style={{ color: "var(--medium-gray)" }}>
              Secure access to EasyPark management
            </p>
          </div>

          {/* Animated QR Element */}
          <div className="qr-animation-container fade-in">
            <div className="qr-animation">
              <svg className="w-16 h-16 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM19 13h2v2h-2zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM15 19h2v2h-2zM17 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2z" />
              </svg>
              <div className="qr-scanner-line"></div>
            </div>
            <p className="qr-text">Scan for Mobile Access</p>
          </div>

          {/* Login Form */}
          <form id="loginForm" className="fade-in">
            {/* Error Message */}
            <div id="errorMessage" className="error-message">
              <strong>Login Failed:</strong> Invalid credentials. Please try again.
            </div>

            {/* Success Message */}
            <div id="successMessage" className="success-message">
              <strong>Success:</strong> Login successful! Redirecting to dashboard...
            </div>

            {/* Email Field */}
            <div className="form-group slide-in">
              <label htmlFor="email" className="form-label">Admin Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="Enter your admin email"
                required
                autoComplete="email"
              />
            </div>

            {/* Password Field */}
            <div className="form-group slide-in">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center mb-8 slide-in">
              <div className="checkbox-container">
                <label className="custom-checkbox">
                  <input type="checkbox" id="remember" name="remember" />
                  <span className="checkmark"></span>
                </label>
                <label htmlFor="remember" className="checkbox-label">Remember me</label>
              </div>

              <a
                href="#"
                className="forgot-link"
                onClick={() => window.showForgotPassword && window.showForgotPassword()}
              >
                Forgot Password?
              </a>
            </div>

            {/* Submit Button */}
            <button onClick={()=>navigate('/dashboard')} type="submit" className="btn-submit slide-in" id="submitBtn">
              Access Dashboard
            </button>
          </form>

          {/* Demo Credentials */}
          <div
            className="mt-12 p-6 rounded-2xl border text-center fade-in"
            style={{ background: "rgba(92, 78, 78, 0.08)", borderColor: "rgba(152, 134, 134, 0.15)" }}
          >
            <p className="text-sm font-medium mb-3" style={{ color: "var(--medium-gray)" }}>
              Demo Credentials
            </p>
            <p className="text-sm" style={{ color: "var(--light-gray)" }}>
              <strong>Email:</strong> admin@easypark.com<br />
              <strong>Password:</strong> admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
