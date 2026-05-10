import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { signInWithGoogle } from '../firebase';
import { googleLoginAPI } from '../services/api';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', city: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    let e = {};
    if (!form.name) e.name = 'Name is required!';
    if (!form.email) e.email = 'Email is required!';
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = 'Invalid email format!';
    if (!form.password) e.password = 'Password is required!';
    else if (form.password.length < 6)
      e.password = 'Minimum 6 characters!';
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
      const res = await registerUser(form);
      localStorage.setItem('user_id', res.data.user_id);
      localStorage.setItem('user_name', form.name);
      setSuccess('✅ Account created! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setErrors({
        general: err.response?.data?.detail || 'Registration failed!'
      });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="navbar">
        <h1>⚡ Skill Exchange</h1>
        <div><Link to="/login">Login</Link></div>
      </div>
      <div className="auth-container">
        <div className="auth-card">
          <h2>Create Account</h2>
          <p className="auth-subtitle">
            Join Skill Exchange for free!
          </p>

          <button className="google-btn" onClick={handleGoogle}>
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google" width="18"/>
            Continue with Google
          </button>

          <div className="divider">
            <span>or sign up with email</span>
          </div>

          {success &&
            <div className="message success">{success}</div>}
          {errors.general &&
            <div className="message error">{errors.general}</div>}

          <div>
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              style={{borderColor: errors.name ? '#ef4444' : ''}}
            />
            {errors.name &&
              <p style={{color:'#ef4444', fontSize:'12px',
                margin:'2px 0 5px'}}>
                ❌ {errors.name}
              </p>}
          </div>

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
              placeholder="Password (min 6 chars)"
              onChange={handleChange}
              style={{borderColor: errors.password ? '#ef4444' : ''}}
            />
            {errors.password &&
              <p style={{color:'#ef4444', fontSize:'12px',
                margin:'2px 0 5px'}}>
                ❌ {errors.password}
              </p>}
          </div>

          <div>
            <input
              name="city"
              placeholder="City (optional)"
              onChange={handleChange}
            />
          </div>

          <button
            className="btn"
            onClick={handleSubmit}
            disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account 🚀'}
          </button>

          <p style={{textAlign:'center', marginTop:'20px',
            color:'#606070', fontSize:'13px'}}>
            Already have an account?{' '}
            <Link to="/login"
              style={{color:'#6366f1', fontWeight:'600'}}>
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;