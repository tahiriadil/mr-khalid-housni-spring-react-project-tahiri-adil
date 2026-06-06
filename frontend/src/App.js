import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import RdvList from './pages/RdvList';
import RdvCreate from './pages/RdvCreate';
import RdvUpdate from './pages/RdvUpdate';
import Dashboard from './pages/Dashboard';
import AdminServices from './pages/AdminServices';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/rendezvous" element={<RdvList />} />
          <Route path="/rendezvous/create" element={<RdvCreate />} />
          <Route path="/rendezvous/update/:id" element={<RdvUpdate />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin/services" element={<AdminServices />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;