import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post('auth/login', {
        email,
        password,
      });

      localStorage.setItem('token', res.data.access_token);
      navigate('/products');
    } catch (err) {
      setError('Login failed');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>Welcome</h1>
          <h1>Back!</h1>
        </div>

        <div className="login-form">
          <label className="input-field">
            <span className="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img" aria-label="">
                <path
                  d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4.5V20h16v-1.5c0-2.5-3.58-4.5-8-4.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <input
              type="email"
              placeholder="Username or Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </label>

          <label className="input-field">
            <span className="input-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img" aria-label="">
                <path
                  d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4Zm7 12H7v-8h10Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="input-action"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <svg viewBox="0 0 24 24" role="img" aria-label="">
                <path
                  d="M12 5c-5 0-9.27 3.11-11 7 1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7Zm0 11a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm0-6a2 2 0 1 0 2 2 2 2 0 0 0-2-2Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </label>

          <button type="button" className="forgot-link">
            Forgot Password?
          </button>

          <button className="login-button" onClick={handleLogin}>
            Login
          </button>

          {error && <p className="login-error">{error}</p>}
        </div>

        <div className="divider">
          <span>- OR Continue with -</span>
        </div>

        <div className="social-row">
          <button type="button" className="social-button google" aria-label="Continue with Google">
            <span>G</span>
          </button>
          <button type="button" className="social-button apple" aria-label="Continue with Apple">
            <span>A</span>
          </button>
          <button type="button" className="social-button facebook" aria-label="Continue with Facebook">
            <span>f</span>
          </button>
        </div>

        <div className="signup-row">
          <span>Create An Account</span>
          <button type="button" className="signup-link">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
