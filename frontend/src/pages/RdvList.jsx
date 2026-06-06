import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function RdvList() {
  const [rdvs, setRdvs] = useState([]);
  const navigate = useNavigate();

  const load = () => {
    api.get('/rendezvous')
      .then(res => setRdvs(res.data))
      .catch(() => navigate('/login'));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Confirmer la suppression ?')) {
      await api.delete(`/rendezvous/${id}`);
      load();
    }
  };

  return (
    <div>
      <h2>Mes Rendez-vous</h2>
      <Link className="btn btn-primary mb-3" to="/rendezvous/create">Nouveau RDV</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Service</th><th>Date</th><th>Heure</th><th>Statut</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rdvs.map(rdv => (
            <tr key={rdv.id}>
              <td>{rdv.service?.nom}</td>
              <td>{rdv.date}</td>
              <td>{rdv.heure}</td>
              <td>{rdv.statut}</td>
              <td>
                <Link className="btn btn-warning btn-sm me-1"
                  to={`/rendezvous/update/${rdv.id}`}>Edit</Link>
                <button className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(rdv.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RdvList;