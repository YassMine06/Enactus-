import React from 'react';
import './App.css';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import Header from './compenant/Header.js';
import Footer from './compenant/Footer.js';
import AppRoutes from './compenant/Approutes.js';
import ScrollToTop from './compenant/ScrollToTop.js';

function AppContent() {
  const location = useLocation();

  // Liste des routes où le Header doit être masqué (en lowercase pour correspondance insensible à la casse)
  const hideHeaderRoutes = ['/about', '/achievement', '/activite', '/projet', '/membre', "/joinus", "/moyenne"];

  // Vérifie si la route actuelle doit masquer le Header
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname.toLowerCase());

  return (
    <div className="App">
      <ScrollToTop />
      {!shouldHideHeader && <Header />}
      <main>
        <AppRoutes /> 
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;