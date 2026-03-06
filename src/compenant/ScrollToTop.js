// compenant/ScrollToTop.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  //On extrait ici uniquement la propriété pathname, qui contient le chemin de la page actuelle.
  //Pr exemple :
  //Si l’URL est http://localhost:3000/about, alors pathname vaut /about.

  useEffect(() => {
    //useEffect : une fonction qui permet d’exécuter du code quand une valeur change.
    //Ici, on exécute le code chaque fois que pathname change, donc à chaque navigation vers une autre page.

    window.scrollTo({ top: 0, behavior: 'smooth' });
    //Fait défiler la page jusqu’en haut (top: 0).
    // Avec un effet fluide grâce à behavior: 'smooth'.
  }, [pathname]);

  return null;
  //Le composant ne rend rien à l’écran : il n'affiche pas d’éléments HTML.
  // Il sert uniquement à faire une action (side effect).
}
