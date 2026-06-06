import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/services').then(res => setServices(res.data));
  }, []);

  return (
    <div>
      <h2>Nos Services</h2>
      <div className="row">
        {services.map(service => (
          <div className="col-md-4 mb-4" key={service.id}>
            <div className="card h-100">
              {service.image && (
                <img
                  src={`http://localhost:8080${service.image}`}
                  className="card-img-top"
                  alt={service.nom}
                  style={{ height: '220px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title">
                  <Link to={`/services/${service.id}`}>{service.nom}</Link>
                </h5>
                <p className="card-text">{service.description}</p>
                <p><strong>Prix:</strong> {service.prix} MAD</p>
                <p><strong>Durée:</strong> {service.duree} min</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;