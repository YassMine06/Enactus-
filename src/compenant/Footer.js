
import "./Footer.css"; // n'oublie pas d'importer le fichier CSS

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Section Gauche */}
        <div className="footer-section">
          <img src="/images/logos/Logo white.png" alt="Enactus Logo" className="footer-logo" />
          <p>Enactus FSBM, Faculté des Sciences Ben M'Sick - Bd Commandant Driss Al Harti, Casablanca 20670 - Maroc</p>
          <p className="footer-contact">
            E-mail : <a href="mailto:enactus24.25fsbm@gmail.com">enactus24.25fsbm@gmail.com</a>
          </p>
          <p className="footer-contact">Tél : Team leader <a href="tel:+212639380894" id='tele'>+212 639 380 894</a> / head of partnerships</p>
        </div>

        {/* Section Milieu */}
        <div className="footer-section">
          <h2>
            <span className="yellow">En</span>trepreneuriat + 
            <span className="yellow"> Ac</span>tion + 
            <span className="yellow"> Us</span>
          </h2>
          <p>Notre capacité à identifier des opportunités, passer à l'action et créer une communauté soudée autour de projets d'impact.</p>
        </div>

        {/* Section Droite */}
        <div className="footer-section">
          <h2>Restez connectés</h2>
          <div className="social-icons">
            <a href="https://www.linkedin.com/company/enactus-fsbmc/" target="_blank" rel="noopener noreferrer">
            <img src="/images/sns/linkedin.png" alt="LinkedIn" className="social-icon" />
            </a>
            <a href="https://www.instagram.com/3nac1us.fsbm?igsh=YWcyaGQyOGMzNzJo" target="_blank" rel="noopener noreferrer">
            <img src="/images/sns/Instagram.png" alt="Instagram" className="social-icon"/>
            </a>
            <a href="https://www.tiktok.com/@enactus.fsbmposting" target="_blank" rel="noopener noreferrer">
            <img src="/images/sns/tiktok.png" alt="TikTok" className="social-icon"/>
            </a>
          </div>
          {/* <button className="subscribe-button">
            Abonnez-vous à notre newsletter
          </button> */}
        </div>

      </div>

      {/* Bas de page */}
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Enactus FSBM. Tous droits réservés.
      </div>
    </footer>
  );
}




