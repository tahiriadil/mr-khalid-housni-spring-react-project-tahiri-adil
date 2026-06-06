import React, { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import api from '../api/axios';

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/dashboard').then(res => setStats(res.data));
  }, []);

  if (!stats) return <p>Chargement...</p>;

  const chartData = {
    labels: stats.labels,
    datasets: [{
      data: stats.data,
      backgroundColor: ['#007bff', '#28a745', '#dc3545'],
    }]
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5>Services</h5>
              <h3>{stats.totalServices}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5>Users</h5>
              <h3>{stats.totalUsers}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white bg-warning mb-3">
            <div className="card-body">
              <h5>Rendez-vous</h5>
              <h3>{stats.totalRdv}</h3>
            </div>
          </div>
        </div>
      </div>
      <h4>Statistiques des RDV</h4>
      <div style={{ maxWidth: '400px' }}>
        <Pie data={chartData} />
      </div>
    </div>
  );
}

export default Dashboard;