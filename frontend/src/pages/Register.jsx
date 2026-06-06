import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Register() {
  const [form, setForm] = useState({
    username: '', email: '', password: '', firstName: '', lastName: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur inscription');
    }
  };

  return (
    <div style={{ maxWidth: '400px' }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Username"
          onChange={e => setForm({ ...form, username: e.target.value })} />
        <input className="form-control mb-2" placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" placeholder="Prénom"
          onChange={e => setForm({ ...form, firstName: e.target.value })} />
        <input className="form-control mb-2" placeholder="Nom"
          onChange={e => setForm({ ...form, lastName: e.target.value })} />
        <input className="form-control mb-2" type="password" placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn btn-primary">Register</button>
      </form>
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
}

export default Register;