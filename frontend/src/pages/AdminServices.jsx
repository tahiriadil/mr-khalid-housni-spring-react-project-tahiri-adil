import React, { useEffect, useState } from 'react';
import api from '../api/axios';

function AdminServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    nom: '', description: '', prix: '', duree: ''
  });
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const load = () => {
    api.get('/services').then(res => setServices(res.data));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('nom', form.nom);
    data.append('description', form.description);
    data.append('prix', form.prix);
    data.append('duree', form.duree);
    if (image) data.append('image', image);

    try {
      if (editId) {
        await api.put(`/services/${editId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('✅ Service modifié avec succès');
      } else {
        await api.post('/services', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMessage('✅ Service ajouté avec succès');
      }
      setForm({ nom: '', description: '', prix: '', duree: '' });
      setImage(null);
      setEditId(null);
      load();
    } catch (err) {
      const errMsg = err.response?.data?.error 
  || err.response?.data 
  || 'inconnue';
setMessage('❌ Erreur: ' + (typeof errMsg === 'object' ? JSON.stringify(errMsg) : errMsg));
    }
  };

  const handleEdit = (service) => {
    setEditId(service.id);
    setForm({
      nom: service.nom,
      description: service.description,
      prix: service.prix,
      duree: service.duree
    });
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmer la suppression ?')) {
      await api.delete(`/services/${id}`);
      setMessage('✅ Service supprimé');
      load();
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({ nom: '', description: '', prix: '', duree: '' });
    setImage(null);
    setMessage('');
  };

  return (
    <div>
      <h2>⚙️ Administration des Services</h2>

      {message && (
        <div className="alert alert-info">{message}</div>
      )}

      {/* Formulaire */}
      <div className="card p-4 mb-4">
        <h4>{editId ? '✏️ Modifier le service' : '➕ Ajouter un service'}</h4>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-2"
            placeholder="Nom du service"
            value={form.nom}
            onChange={e => setForm({ ...form, nom: e.target.value })}
            required
          />
          <textarea
            className="form-control mb-2"
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            required
          />
          <input
            className="form-control mb-2"
            placeholder="Prix (MAD)"
            type="number"
            step="0.01"
            value={form.prix}
            onChange={e => setForm({ ...form, prix: e.target.value })}
            required
          />
          <input
            className="form-control mb-2"
            placeholder="Durée (minutes)"
            type="number"
            value={form.duree}
            onChange={e => setForm({ ...form, duree: e.target.value })}
            required
          />
          <input
            className="form-control mb-3"
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files[0])}
          />
          <button className={`btn ${editId ? 'btn-warning' : 'btn-success'} me-2`}>
            {editId ? '💾 Modifier' : '➕ Ajouter'}
          </button>
          {editId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Annuler
            </button>
          )}
        </form>
      </div>

      {/* Liste des services */}
      <h4>Liste des services ({services.length})</h4>
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Image</th>
            <th>Nom</th>
            <th>Prix</th>
            <th>Durée</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service.id}>
              <td>
                {service.image ? (
                  <img
                    src={`http://localhost:8080${service.image}`}
                    width="60" height="60"
                    style={{ objectFit: 'cover' }}
                    alt={service.nom}
                  />
                ) : '—'}
              </td>
              <td>{service.nom}</td>
              <td>{service.prix} MAD</td>
              <td>{service.duree} min</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-1"
                  onClick={() => handleEdit(service)}>
                  ✏️ Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(service.id)}>
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminServices;