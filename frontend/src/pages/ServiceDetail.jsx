import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function ServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/services/${id}`).then(res => setService(res.data));
    api.get('/auth/me').then(res => setUser(res.data)).catch(() => setUser(null));
  }, [id]);

  if (!service) return <p>Chargement...</p>;

  return (
    <div>
      <h2>{service.nom}</h2>
      {service.image && (
        <img src={`http://localhost:8080${service.image}`} width="400" alt={service.nom} />
      )}
      <p>{service.description}</p>
      <p><strong>Prix:</strong> {service.prix} MAD</p>
      <p><strong>Durée:</strong> {service.duree} minutes</p>
      {user ? (
        <button className="btn btn-success" onClick={() => navigate('/rendezvous/create')}>
          Réserver ce service
        </button>
      ) : (
        <button className="btn btn-primary" onClick={() => navigate('/login')}>
          Login pour réserver
        </button>
      )}
    </div>
  );
}

export default ServiceDetail;