import React from 'react';

function Footer() {
  return (
    <footer style={{
      backgroundColor: '#212529',
      color: 'white',
      padding: '30px 0',
      marginTop: '40px'
    }}>
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h5 style={{ fontWeight: 'bold', marginBottom: '10px' }}>
              🌿 Centre Bien-Être
            </h5>
            <p>
              Plateforme de réservation des services de bien-être :
              massage, spa et relaxation.
            </p>
          </div>

          <div className="col-md-4">
            <h5 style={{ fontWeight: 'bold', marginBottom: '10px' }}>
              Réseaux Sociaux
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="https://www.instagram.com" target="_blank"
                  rel="noreferrer" style={{ color: '#adb5bd', textDecoration: 'none' }}>
                  📸 wellness de maroc
                </a>
              </li>
              <li className="mb-2">
                <a href="https://web.facebook.com" target="_blank"
                  rel="noreferrer" style={{ color: '#adb5bd', textDecoration: 'none' }}>
                  📘 wellness de maroc
                </a>
              </li>
              <li className="mb-2">
                <a href="mailto:wellness@gmail.com"
                  style={{ color: '#adb5bd', textDecoration: 'none' }}>
                  📧 wellness@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 style={{ fontWeight: 'bold', marginBottom: '10px' }}>Contact</h5>
            <p>📧 Email : wellness@gmail.com</p>
            <p>📞 Téléphone : +212 621214488</p>
            <p>📍 Adresse : Rabat avenue Akkdale N 55</p>
          </div>

        </div>

        <div style={{
          borderTop: '1px solid #444',
          marginTop: '20px',
          paddingTop: '10px',
          textAlign: 'center',
          fontSize: '14px'
        }}>
          © 2026 Centre de Bien-Être — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}

export default Footer;