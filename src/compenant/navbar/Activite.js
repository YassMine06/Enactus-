import React from 'react';
import Navbar from '../Navbar';
import './Activite.css';

const activites = [
  {
    title: "Journée d'intégration/lancement (2024-2025)",
    description: `La journée de lancement et d'intégration a permis de présenter le club Enactus FSBM tout en facilitant l'intégration des nouveaux membres à travers des jeux et des activités de cohésion. Un moment de partage et de convivialité, marquant le début d'une aventure collective.`,
  },
  {
    title: "Compétition - Demi finale",
    description: `La fin d'une aventure, mais le début d'une autre. Nous aurions pu atteindre des sommets, mais les choses ne se passent pas toujours comme on l'aurait souhaité.
L'histoire est en marche et nous sommes fiers d'être parmi les 12 meilleures équipes du Maroc, une première historique pour Enactus FSBM. 
The journey is ongoing. 
E la storia continua.`,
  },
  {
    title: "Compétition - Phase des ligues (29 juin 2024)",
    description: `En compétition à UIT Kenitra, Enactus FSBM a pris sa place méritée en tête, prouvant que la foi dépasse les statistiques. Malgré des chances qui semblaient minimes, c'est la confiance et l'esprit d'équipe qui ont dominé. Parce qu'en famille et entre coéquipiers, la force est décuplée, et ensemble, ils avancent vers de nouveaux défis avec la conviction que le meilleur est à venir.`,
  },
  {
    title: "Journée 8 mars : 09/03/2024",
    description: `L'événement "L'innovation au féminin : Explorer la science et l'entrepreneuriat" a mis en lumière le rôle des femmes dans ces deux domaines. Panels sur les femmes leaders en sciences et entrepreneuriat, suivis d'un atelier sur le Brand Building. Des experts tels qu'Abdellah Zerhouni, Sanaâ Benahmed et Malika Izid ont partagé leurs expériences inspirantes.`,
  },
  {
    title: "Hackathon : 15-17/12/2023",
    description: `Du 15 au 17 décembre 2023, notre équipe a participé au Méga Hackathon Panafricain, où nous avons eu l'opportunité de développer des idées de projets innovants en un temps limité, démontrant notre créativité et notre capacité à relever des défis dans un cadre compétitif.`,
  },
];

const Activite = () => {
  return (
    <>
    <div className="background-image" style={{ backgroundImage: `url('/images/logos/background.png')` }}>
      <Navbar />
      <div className="activites-container">
        <h1 className="activites-title">Nos Activités</h1>
        {activites.map((item, index) => (
          <div key={index} className="activite-card">
            <h2 className="activite-title">{item.title}</h2>
            <p className="activite-description">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Activite;
