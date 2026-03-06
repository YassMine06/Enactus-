import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar({ light }) {
  // Determine the logo image based on the light theme
const logoSrc = light ? '/images/logos/Logo white.png' : '/images/logos/logo - enactus fsbm.png';


  return (
    <>
      <div className={`classheader ${light ? 'navbar-light' : ''}`}>
        <div className="header-section logo">
          <Link to="/">
            <img src={logoSrc} alt="Logo Enactus" id="logo-enactus" width={'150px'} />
          </Link>
        </div>
        
        <div className="header-section center-menu">
          <div className="menu"> 
            <button className="menu-button">
              DÉCOUVRIR <span style={{ color: '#fbc607a2' }}> &nbsp;&nbsp;ENACTUS</span> &nbsp;<span className='fleche'></span>
            </button>
            <nav className="menu-content">
              <Link to={"/About"}>À propos</Link>
              <Link to={"/Achievement"}>Réalisations</Link>
              <Link to={"/Activite"}>Activités</Link>
              <Link to={"/Projet"}>Projets</Link>
              <Link to={"/Membre"}>Membres</Link>
              <Link to={"/Moyenne"}>Moyenne</Link>
            </nav>
          </div>
        </div>
      
        <div className="header-section join">
          <Link to={"/JoinUs"}>
            <button className="join-btn">Rejoignez-Nous</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
