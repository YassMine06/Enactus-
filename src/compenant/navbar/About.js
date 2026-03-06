import React from 'react';
import './About.css';
import Navbar from '../Navbar';

function About() {
  return (<>
  
    <section className="about-section" style={{ backgroundImage: `url('/images/logos/background.png')` }}>
    <Navbar/>
    
    <h2 className='about-title'>
            ENACTUS FSBM <br/><span style={{fontSize:'20px'}}>(Faculté des Sciences Ben M'sick)</span>
          </h2>
      <div className="about-container">
        <div className="about-image">
          <img src='/images/activite/Hackathon.JPG' alt="Enactus FSBM" />
        </div>
        <div className="about-text">
          <p>
            ⇒ <strong>Enactus FSBM</strong>, fondée en mars 2014 par Abderazak Bouhram, est l'héritière
            d'initiatives lancées en 2009 sous l'appellation SIFE. Depuis sa création, l'équipe développe
            des projets à impact social et économique, mobilisant chaque année 50 à 100 membres. Enactus
            FSBM a récemment été classée parmi le <strong>top 12 du Maroc</strong> et a été demi-finaliste
            lors des compétitions 2023-2024.
          </p>
          <h3>Missions</h3>
          <p>
            ⇒ Enactus FSBM a pour mission de mobiliser les étudiants pour devenir des <strong>leaders engagés</strong> 
            en réalisant des projets innovants qui offrent des solutions durables aux défis sociaux et environnementaux.
          </p>
        </div> 
       </div>
    </section>
    </>
  );
}

export default About;
