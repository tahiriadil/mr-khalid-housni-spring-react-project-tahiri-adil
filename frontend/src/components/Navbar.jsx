import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/auth/me')
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    await api.post('/auth/logout');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">
        <Link className="navbar-brand" to="/">🌿 Centre Bien-Être</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/services">Services</Link>
          <Link className="nav-link" to="/admin/services">⚙️ Admin</Link>
          <Link className="nav-link" to="/dashboard">Dashboard</Link>
          {user ? (
            <>
              <Link className="nav-link" to="/rendezvous">Mes RDV</Link>
              <span className="nav-link text-white">👤 {user.username}</span>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;