import React from 'react';
import './Decouvrir.css';
import { Link } from 'react-router-dom';

function Decouvrir() {
  const menuItems = [
    {
      title: "À propos d'Enactus",
      path: "/About",
      img: "/images/logos/logo - enactus fsbm.png"
    },
    {
      title: "Nos Réalisations",
      path: "/Achievement",
      img: "/images/decouvrir/d.png"
    },
    {
      title: "Nos Activités",
      path: "/Activite",
      img: "/images/decouvrir/c.png"
    },
    {
      title: "Projets Réalisés",
      path: "/Projet",
      img: "/images/decouvrir/a.png"
    },
    {
      title: "Membres du Bureau",
      path: "/Membre",
      img: "/images/decouvrir/b.png"
    }
  ];

  return (<>
  
  <h1 className="decouvrir-title">Decouvrir Enactus</h1>
    <div className="nav-blocks-container">
      {menuItems.map((item, index) => (
        <Link to={item.path} key={index} className="nav-block">
          <div className="nav-image-container">
            <img src={item.img} alt={item.title} className="nav-image" />
            <div className="nav-overlay"></div>
          </div>
          <h3 className="nav-title">{item.title}</h3>
        </Link>
      ))}
    </div>
    </>
  );
}

export default Decouvrir;