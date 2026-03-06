import React, {useEffect} from 'react';
import './Header.css';
// import { Link } from 'react-router-dom';
import Decouvrir from './Decouvrir.js';
import Partners from './Partners.js';
import Navbar from './Navbar.js';

function Header() {
  useEffect(() => {
    const counters = document.querySelectorAll('.circle span');
    // Sélectionne tous les éléments <span> à l’intérieur d’un élément ayant la classe "circle"
    // Cela renvoie une NodeList de tous les compteurs à animer

    counters.forEach(counter => { // Pour chaque élément (span) trouvé, on exécute la fonction suivante
      const updateCount = () => { // Fonction qui va mettre à jour le texte du compteur progressivement

        const target = +counter.getAttribute('data-target');
        // Récupère la valeur finale à atteindre depuis l’attribut HTML "data-target"
        // Le "+" devant convertit la chaîne en nombre

        const count = +counter.innerText;
        // Récupère la valeur actuelle affichée dans le <span>
        // Elle est aussi convertie en nombre

        const speed = 80; // Vitesse de mise à jour du compteur (en millisecondes)

        if (count < target) { // Si la valeur actuelle est inférieure à la valeur cible
          counter.innerText = '+' + Math.ceil(count + target / 90);

          // target / 90 est utilisé pour déterminer combien de valeur ajouter à chaque itération (pas pour lincrementation)
          // Math.ceil() arrondit à l’entier supérieur (si on a 0.5, ça devient 1)

          setTimeout(updateCount, speed);
          //Elle réexécute la fonction updateCount après un délai (ici speed = 80 ms), ce qui crée l’effet d’animation fluide.
          //setTimeout pour recommencer l’incrémentation après un court moment, comme une boucle avec pause.


        } else {
          counter.innerText = '+' + target;
          // Si la valeur est atteinte ou dépassée, on affiche exactement le chiffre cible avec un "+"
        }
      };

      updateCount(); // On démarre l’animation du compteur
    });
  }, []); // Le tableau vide [] signifie que ce code s’exécute **une seule fois** après le premier rendu

  return (<>
    <div  style={{ backgroundImage: `url('/images/activite/backgrounf.JPG')`, padding: '10px' }} className='header'>
    <header>
      <Navbar light/>

      <div className="header-stats animated-info">
        <div className="stat-box">
          <p id='fondation'><strong>Fondation:</strong><span className="static-number">    2014</span></p>
        </div>
        
        <div className="stat-grid">
          <div className="stat-item">
            <p><strong>Jeunes mobilisés</strong></p>
            <div className="circle"><span data-target="1000">0</span><p>étudiants<br />impactés</p></div>
          </div>
        
          <div className="stat-item">
            <p><strong>Projets développés</strong></p>
            <div className="circle"><span data-target="40">0</span><p>projets<br />réalisés</p></div>
          </div>
        
          <div className="stat-item">
            <p><strong>Bénéficiaires impactés</strong></p>
            <div className="circle"><span data-target="500">0</span><p>personnes</p></div>
          </div>
        
          <div className="stat-item">
            <p><strong>Heures de formation</strong></p>
            <div className="circle"><span data-target="3000">0</span><p>heures</p></div>
          </div>
        
          <div className="stat-item">
            <p><strong>ODD touchés</strong></p>
            <div className="circle"><span data-target="13" id='c13'>0</span></div>
          </div>
        </div>
      </div>
    
    </header>
    </div>
    <div style={{ backgroundImage: `url('/images/logos/background.png')` }} className='decouvrir'>
    <Decouvrir/>.
    <br/>
    <br/>
    <Partners/>
    </div>
    </>
  )
}

export default Header
