import React, { useState, useContext } from 'react';
import axios from 'axios';
import FormInput from '../components/FormInput';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';


export default function Register() {
  const { setLoading, loading: ctxLoading, login } = useContext(AuthContext) || {};
  const [localLoading, setLocalLoading] = useState(false);
  const isLoading = typeof ctxLoading !== 'undefined' ? ctxLoading : localLoading;

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!form.name || !form.email || !form.password) {
      setMsg('Please fill all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setMsg('Please enter a valid email');
      return;
    }
    
    if (form.password.length < 6) {
      setMsg('Password must be at least 6 characters');
      return;
    }

    try {
      if (setLoading) setLoading(true); else setLocalLoading(true);

      const res = await axios.post(`http://localhost:5000/api/auth/register`, form, {
        headers: { 'Content-Type': 'application/json' }
      });

      const data = res.data;

      if (data.token && data.user) {
        if (login) {
          login(data);        
          navigate('/');      
          return;
        } else {
          setMsg('Registration successful — redirecting to login...');
          setTimeout(() => navigate('/login'), 900);
          return;
        }
      }

      setMsg(data.msg || 'Registration completed. Please login.');
      setTimeout(() => navigate('/login'), 900);

    } catch (err) {
      if (err.response && err.response.data) {
        setMsg(err.response.data.msg || 'Registration failed');
      } else {
        setMsg('Network error, try again');
      }
      console.error(err);
    } finally {
      if (setLoading) setLoading(false); else setLocalLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit} noValidate>
        <FormInput label="Name" name="name" value={form.name} onChange={handleChange} />
        <FormInput label="Email" name="email" value={form.email} onChange={handleChange} />
        <FormInput label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
        {msg && <div style={{ color: msg.includes('successful') ? 'green' : 'crimson', marginBottom: 8 }}>{msg}</div>}
        <button className="btn" type="submit" disabled={isLoading}>
          {isLoading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
}