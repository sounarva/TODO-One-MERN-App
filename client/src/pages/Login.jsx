import React, { useState, useContext } from 'react';
import FormInput from '../components/FormInput';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';

export default function Login() {
  const { login, loading: ctxLoading, setLoading } = useContext(AuthContext) || {};
  const [localLoading, setLocalLoading] = useState(false);
  const isLoading = typeof ctxLoading !== 'undefined' ? ctxLoading : localLoading;
  const [form, setForm] = useState({ email: '', password: '' });
  const [localError, setLocalError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    if (!form.email || !form.password) {
      setLocalError('Please fill both fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setLocalError('Please enter a valid email');
      return;
    }

    try {
      if (setLoading) setLoading(true); else setLocalLoading(true);
      const res = await axios.post('http://localhost:5000/api/auth/login', form, {
        headers: { 'Content-Type': 'application/json' },
      });
      const data = res.data;
      if (data.token && data.user) {
        if (login) login(data);         // save token & user in AuthContext (+ localStorage)
        setLocalError(null);
        navigate('/');                  // go to home or dashboard
        return;
      }

      setLocalError(data.msg || 'Login completed but no token returned');
      // success: data = { token, user }
    } catch (err) {
      setLocalError('Network error, try again');
      console.error(err);
    } finally {
      if (setLoading) setLoading(false); else setLocalLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <FormInput label="Email" name="email" value={form.email} onChange={handleChange} />
        <FormInput label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
        {localError && <div style={{ color: 'crimson', marginBottom: 8 }}>{localError}</div>}
        <button className="btn" type="submit" disabled={isLoading}>
          {isLoading ? "Logging In..." : "Login"}
        </button>
      </form>
    </div>
  );
}
