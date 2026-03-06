import React, { useState } from 'react';
import './Achievement.css';
import Navbar from '../Navbar';

const achievements = [
  {
    title: 'Top 12 du Maroc',
    image: '/images/activite/Compétition(1).JPG',
  },
  {
    title: 'Demi finaliste 2023-2024',
    image: '/images/activite/Compétition.JPG',
  },
  {
    title: 'Gagnant de prix Enactus Got Impact',
    image: '/images/activite/Compétition Demi Final(1).JPG',
  },
];

const Achievement = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 1 >= achievements.length ? 0 : prevIndex + 1
    );
    //Si on est déjà à la fin du tableau (prevIndex + 1 >= achievements.length), on revient au début (0).
    //Sinon, on incrémente simplement l’index de 1.
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? achievements.length - 1 : prevIndex - 1
    );
    //Si on est déjà au début (index === 0), on revient à la fin du tableau.
    // Sinon, on décrémente l’index de 1.
  };

  return (
    <div
      className="background-image"
      style={{ backgroundImage: `url('/images/logos/background.png')` }}
    >
      <Navbar />
      <div className="achievement-container">
        <h2 className="achievement-title">Nos Réalisations</h2>
        <button className="arrow left" onClick={handlePrev}>‹</button>
        <div className="achievement-list">
          <div className="achievement-item">
            <img
              src={achievements[currentIndex].image}
              alt={achievements[currentIndex].title}
              className="achievement-image"
            />
            <div className="achievement-caption">
              <h3>{achievements[currentIndex].title}</h3>
            </div>
          </div>
        </div>
        <button className="arrow right" onClick={handleNext}>›</button>

      </div>
    </div>
  );
};

export default Achievement;
