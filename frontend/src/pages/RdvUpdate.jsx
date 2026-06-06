import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

function RdvUpdate() {
  const { id } = useParams();
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ serviceId: '', date: '', heure: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/services').then(res => setServices(res.data));
    api.get('/rendezvous').then(res => {
      const rdv = res.data.find(r => r.id === Number(id));
      if (rdv) {
        setForm({
          serviceId: rdv.service.id,
          date: rdv.date,
          heure: rdv.heure
        });
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/rendezvous/${id}`, {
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
      <h2>Modifier le rendez-vous</h2>
      <form onSubmit={handleSubmit}>
        <select className="form-control mb-2" value={form.serviceId}
          onChange={e => setForm({ ...form, serviceId: e.target.value })}>
          <option value="">-- Choisir un service --</option>
          {services.map(s => (
            <option key={s.id} value={s.id}>{s.nom}</option>
          ))}
        </select>
        <input className="form-control mb-2" type="date" value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })} />
        <input className="form-control mb-2" type="time" value={form.heure}
          onChange={e => setForm({ ...form, heure: e.target.value })} />
        <button className="btn btn-warning">Modifier</button>
      </form>
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
}

export default RdvUpdate;