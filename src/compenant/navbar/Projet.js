import React from 'react';
import Navbar from '../Navbar';
import './Projet.css';

const projets = [
  {
    nom: "Biogazify",
    image: "/images/projet/biogazify.png",
    description: "Projet vise à convertir du biogaz issu de déchets organiques en une source d'énergie pratique pour la cuisine."
  },
  {
    nom: "Bistrokabb",
    image: "/images/projet/bistrokab.png",
    description: "Bistrokabb valorise le câprier marocain en créant des produits sains, tout en soutenant les producteurs, l'artisanat local et l'emploi féminin."
  },
  {
    nom: "Botabaقa ",
    image: "/images/projet/Botaba9a.png",
    description: "Bota Baقa propose un capteur intelligent qui anticipe les coupures de gaz en alertant avant que la bouteille ne soit vide, assurant confort et tranquillité au quotidien."
  },
  {
    nom: "Bottle 3D",
    image: "/images/projet/bottle3d.png",
    description: "projet vise à collecter et traiter les bouteilles en plastique pour les recycler en filaments utilisables dans les imprimantes 3D."
  },
  {
    nom: "Educlass mingle",
    image: "/images/projet/educlass mingle.png",
    description: "un site web intégrant réseaux sociaux et étude, facilitant l'apprentissage, la révision et la communication simultanément pour les utilisateurs. "
  },
  {
    nom: "ENBO",
    image: "/images/projet/enbo.png",
    description: "propose des boîtes écologiques à trois couches, faites de matériaux recyclés, pour protéger les produits et assurer leur traçabilité."
  },
  {
    nom: "POTRINOV",
    image: "/images/projet/potrinov.png",
    description: "POTRINOV allie tradition et innovation pour moderniser la poterie, en soutenant un artisanat durable et en offrant bientôt une vitrine digitale à ses créations."
  },
  {
    nom: "Reskin",
    image: "/images/projet/reskin.png",
    description: "Reskin lutte contre le gaspillage alimentaire en transformant les déchets en cosmétiques durables, réduisant l'empreinte carbone et répondant aux besoins des consommateurs soucieux de l'environnement."
  },
  {
    nom: "Sitauti",
    image: "/images/projet/sitauti.png",
    description: "Une plateforme interactive dédiée à l'autisme, offrant divers moyens de soutien aux autistes, leurs familles et aidants,répondant à un besoin social urgent."
  },
  {
    nom: "Uniride",
    image: "/images/projet/uniride.png",
    description: "une application mobile optimise le transport étudiant au Maroc avec covoiturage adaptatif, promouvant mobilité durable, économique et sécurisée."
  },
  {
    nom: "VOLTAINOS",
    image: "/images/projet/voltainos.png",
    description: "VOLTAINOS propose une solution énergétique innovante en combinant énergie éolienne et technologie piézoélectrique pour une production d'électricité souple et durable."
  },
];

const Projet = () => {
  return (
    <>
    <div style={{ backgroundImage: `url('/images/logos/background.png')` }}>
      <Navbar />
      <div className="projets-container">
        <h1 className="projets-title">Projets Réalisés</h1>
        <div className="projets-grid">
          {projets.map((projet, index) => (
            <div key={index} className="projet-card">
              <img src={projet.image} alt={projet.nom} className="projet-logo" />
              <h3 className="projet-nom">{projet.nom}</h3>
              <p className="projet-description">{projet.description}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </>
  );
};

export default Projet;
