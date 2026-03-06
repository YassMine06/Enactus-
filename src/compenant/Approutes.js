import { Routes, Route } from 'react-router-dom';
import About from './navbar/About';
import Achievement from './navbar/Achievement';
import Activite from './navbar/Activite';
import Projet from './navbar/Projet';
import Membre from './navbar/Membre';
import JoinUs from './JoinUs';
import Moyenne from './navbar/Moyenne';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/about" element={<About />} />
      <Route path="/achievement" element={<Achievement />} />
      <Route path="/activite" element={<Activite />} />
      <Route path="/projet" element={<Projet />} />
      <Route path="/membre" element={<Membre />} />
      <Route path="/JoinUs" element={<JoinUs />} />
      <Route path="/moyenne" element={<Moyenne />} />

    </Routes>
  );
}

export default AppRoutes;