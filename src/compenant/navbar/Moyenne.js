import React from 'react'
import { useState } from 'react'
import Navbar from '../Navbar';


function Moyenne(){
    const [Etudiants, setEtudiants] = useState([
    {nom: 'sara', note: 14, index:1 },
    {nom: 'Yassine', note: 12, index:2 },
    {nom: 'Imane', note: 16, index:3 }
]);
function Calculer(){
       let sum=0
        {Etudiants.map(etu=>(
        sum=parseFloat(etu.note)+sum
      ))
    }
    document.getElementById('moyenne').textContent=sum/3;
}

  return (
    <div>
        <Navbar />
      <h1>Liste des etudiants</h1>
      {Etudiants.map(etu=>(
        <p key={etu.index}>{etu.nom} - {etu.note}/20</p>
      )


      )}
      <button onClick={Calculer}> calculer moyenne</button>
      <p> Moyenne : <span id ='moyenne'></span></p>
      <p></p>
    </div>
  )
}

export default Moyenne
