import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function RdvCreate() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ serviceId: '', date: '', heure: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/services').then(res => setServices(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rendezvous', {
        serviceId: Number(form.serviceId),
        date: form.date,
        heure: form.heure
      });
      navigate('/rendezvous');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur');
    }
  };

  return (
    <div style={{ maxWidth: '500px' }}>
      <h2>Réserver un rendez-vous</h2>
      <form onSubmit={handleSubmit}>
        <select className="form-control mb-2"
          onChange={e => setForm({ ...form, serviceId: e.target.value })}>
          <option value="">-- Choisir un service --</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.nom}</option>
          ))}
        </select>
        <input className="form-control mb-2" type="date"
          onChange={e => setForm({ ...form, date: e.target.value })} />
        <input className="form-control mb-2" type="time"
          onChange={e => setForm({ ...form, heure: e.target.value })} />
        <button className="btn btn-success">Réserver</button>
      </form>
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
}

export default RdvCreate;