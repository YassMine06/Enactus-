import React from 'react';
import './JoinUs.css';
import Navbar from './Navbar';
function JoinUs(){
  function validerFormulaire(e){
    e.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const filiere = document.getElementById("filiere").value.trim();
    const message = document.getElementById("message").value.trim();
    const cv = document.getElementById("cv").files[0];

    if (nom === "") {
      alert("Veuillez saisir le nom");
      document.getElementById("nom").focus();
      return false;
    }

    if (prenom === "") {
      alert("Veuillez saisir le prénom");
      document.getElementById("prenom").focus();
      return false;
    }

    if (email === "") {
      alert("Veuillez saisir l'email");
      document.getElementById("email").focus();
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Veuillez saisir un email valide");
      document.getElementById("email").focus();
      return false;
    }

    if (filiere === "") {
      alert("Veuillez saisir votre filière");
      document.getElementById("filiere").focus();
      return false;
    }

    if (message === "") {
      alert("Veuillez expliquer pourquoi vous souhaitez nous rejoindre");
      document.getElementById("message").focus();
      return false;
    }

    if (cv && !cv.name.endsWith('.pdf') && !cv.name.endsWith('.doc') && !cv.name.endsWith('.docx')) {
      alert("Veuillez télécharger un CV au format PDF, DOC ou DOCX");
      document.getElementById("cv").focus();
      return false;
    }
    
    console.log({
      nom, prenom, email, filiere, message, cv
    });

    alert("Merci pour votre candidature !");
    return true;
  };

  return (
    <div className="joinus-background" style={{ backgroundImage: `url('/images/logos/background.png')` }}>
      <Navbar />
      <h2 className="join-title">Rejoignez-nous</h2>
      <div className="joinus-container">
        <form onSubmit={validerFormulaire} className="joinus-form">
          <input type="text" id="nom" name="nom" placeholder="Nom" />
          <input type="text" id="prenom" name="prenom" placeholder="Prénom" />
          <input type="email" id="email" name="email" placeholder="Email" />
          <input type="text" id="filiere" name="filiere" placeholder="Filière / Spécialité" />
          <textarea id="message" name="message" placeholder="Pourquoi souhaitez-vous nous rejoindre ?" rows="4"></textarea>
          <label className="upload-label">
            Joindre votre CV (optionnel)
            <input type="file" id="cv" name="cv" accept=".pdf,.doc,.docx" />
          </label>

            <div className="button-group">
              <button type="submit">Envoyer</button>
              <button type="reset" className="reset-button">Réinitialiser</button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default JoinUs;
