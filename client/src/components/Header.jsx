import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Header(){
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="brand">TODO ONE</div>
      <nav>
        <Link to="/">Home</Link>
        {!user && <Link to="/register">Register</Link>}
        {!user && <Link to="/login">Login</Link>}
        {user && <span style={{marginLeft:12}}>Hi, {user.name}</span>}
        {user && <button onClick={onLogout} style={{
          marginLeft:12, background:'red', border:'none', padding:'10px 25px', borderRadius:6, cursor:'pointer' , color:'white' , fontSize:'15px' , fontFamily:"monospace"
        }}>Logout</button>}
      </nav>
    </header>
  );
}
