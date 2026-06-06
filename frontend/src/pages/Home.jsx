import React from 'react';

function Home() {
  return (
    <div>
      {/* Carousel */}
      <div id="carouselExampleIndicators" className="carousel slide"
        data-bs-ride="carousel" data-bs-interval="3000">

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="0" className="active"
            aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/images/Royal-Mansour-Tamuda-Bay-Luxe-Wellness-Club-52.jpg"
              className="d-block w-100"
              style={{ height: '450px', objectFit: 'cover' }}
              alt="Royal Mansour" />
          </div>
          <div className="carousel-item">
            <img src="/images/Un-nouvel-espace-bien-etre-a-Paris-01.jpg"
              className="d-block w-100"
              style={{ height: '450px', objectFit: 'cover' }}
              alt="Bien-être Paris" />
          </div>
          <div className="carousel-item">
            <img src="/images/792940-les-etangs-de-corot-renove-spa-phytomer.jpg"
              className="d-block w-100"
              style={{ height: '450px', objectFit: 'cover' }}
              alt="Spa Phytomer" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button"
          data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button"
          data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Contenu */}
      <div className="container mt-5">
        <h1>🌿 Bienvenue à notre Centre de Bien-Être</h1>
        <p className="lead">
          Bienvenue sur notre site de bien-être. Nous sommes heureux de vous accueillir
          dans notre espace dédié à la détente et au confort. Notre centre vous propose
          plusieurs services comme le massage, le spa et des soins pour le corps afin
          de vous aider à vous relaxer et à retrouver votre énergie.
        </p>
        <a href="/services" className="btn btn-success btn-lg">
          Découvrir nos services
        </a>
      </div>
    </div>
  );
}

export default Home;