import React from 'react';
import Navbar from '../Navbar';
import './Membre.css';

const membres = [
  {
    nom: "Younes TAOUMI",
    role: "Team Leader",
    image: "/images/membres/younes.png",
    description: "Leader de l'équipe, il supervise la stratégie et l'organisation du club."
  },
  {
    nom: "Maryam BADRI",
    role: "Vice Team Leader",
    image: "/images/membres/maryam.png",
    description: "Soutient le leader et coordonne les efforts des différentes sections."
  },
  {
    nom: "Wiam ABOUTARA BELRHITI",
    role: "Vice President Project",
    image: "/images/membres/wiam.png",
    description: "Responsable de la gestion et du suivi des projets du club."
  },
  {
    nom: "Ammar MASSAOUDI",
    role: "Communication Manager",
    image: "/images/membres/ammar.png",
    description: "Gère la communication interne et externe du club."
  },
  {
    nom: "Hind ZAKY",
    role: "Human Resources Manager",
    image: "/images/membres/hind.png",
    description: "S'occupe du recrutement et de la gestion des ressources humaines."
  },
  {
    nom: "Abdelwadoud EL BAROUJI",
    role: "Treasurer",
    image: "/images/membres/abdelwadoud.png",
    description: "Responsable de la gestion financière du club."
  },
  {
    nom: "Basma JAWHAR",
    role: "Event Manager",
    image: "/images/membres/basma.png",
    description: "Organise les événements et assure leur bon déroulement."
  },
  {
    nom: "Imane OUAZZANI CHAHDI",
    role: "Head of Partnerships",
    image: "/images/membres/imane.png",
    description: "Développe les partenariats stratégiques et les collaborations."
  },
];

const Membre = () => {
  return (
    <div className="membres-background" style={{ backgroundImage: `url('/images/logos/background.png')` }}>
      <Navbar />
      <div className="membres-container">
        <h1 className="membres-title">Notre Équipe</h1>
        <div className="membres-grid">
          {membres.map((membre, index) => (
            <div key={index} className="membre-card">
              <img src={membre.image} alt={membre.nom} className="membre-photo" />
              <h3 className="membre-nom">{membre.nom}</h3>
              <p className="membre-role">{membre.role}</p>
              <p className="membre-description">{membre.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Membre;