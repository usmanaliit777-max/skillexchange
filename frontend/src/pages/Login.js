import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { signInWithGoogle } from '../firebase';
import { googleLoginAPI } from '../services/api';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '', password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    let e = {};
    if (!form.email) e.email = 'Email is required!';
    if (!form.password) e.password = 'Password is required!';
    return e;
  };
const handleGoogle = async () => {
  try {
    const googleUser = await signInWithGoogle();
    const res = await googleLoginAPI({
      email: googleUser.email,
      name: googleUser.name,
      photo: googleUser.photo
    });
    localStorage.setItem('user_id', res.data.user_id);
    localStorage.setItem('user_name', res.data.name);
    if (googleUser.photo) {
      localStorage.setItem('user_photo', googleUser.photo);
    }
    navigate('/dashboard');
  } catch (err) {
    setErrors({ general: 'Google login failed!' });
  }
};
  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setLoading(true);
    try {
      const res = await loginUser(form);
      localStorage.setItem('user_id', res.data.user_id);
      localStorage.setItem('user_name', res.data.name);
      navigate('/dashboard');
    } catch (err) {
      setErrors({
        general: err.response?.data?.detail || 'Login failed!'
      });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="navbar">
        <h1>⚡ Skill Exchange</h1>
        <div><Link to="/register">Register</Link></div>
      </div>
      <div className="auth-container">
        <div className="auth-card">
          <h2>Welcome Back!</h2>
          <p className="auth-subtitle">
            Login to your account
          </p>

          <button className="google-btn" onClick={handleGoogle}>
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google" width="18"/>
            Continue with Google
          </button>

          <div className="divider">
            <span>or login with email</span>
          </div>

          {errors.general &&
            <div className="message error">{errors.general}</div>}

          <div>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              style={{borderColor: errors.email ? '#ef4444' : ''}}
            />
            {errors.email &&
              <p style={{color:'#ef4444', fontSize:'12px',
                margin:'2px 0 5px'}}>
                ❌ {errors.email}
              </p>}
          </div>

          <div>
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              style={{borderColor: errors.password ? '#ef4444' : ''}}
            />
            {errors.password &&
              <p style={{color:'#ef4444', fontSize:'12px',
                margin:'2px 0 5px'}}>
                ❌ {errors.password}
              </p>}
          </div>

          <button
            className="btn"
            onClick={handleSubmit}
            disabled={loading}>
            {loading ? 'Logging in...' : 'Login ✅'}
          </button>

          <p style={{textAlign:'center', marginTop:'20px',
            color:'#606070', fontSize:'13px'}}>
            Don't have an account?{' '}
            <Link to="/register"
              style={{color:'#6366f1', fontWeight:'600'}}>
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;