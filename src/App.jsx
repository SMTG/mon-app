import React from "react";
import Carte from "./Carte";
import Cartebis from "./Cartebis";
import Profil from "./Profil";
import Statut from "./Statut";
import Panier from "./Panier";
import ListeProduits from "./ListeProduits";
import Catalogue from "./Catalogue";
import Entete from "./Entete";
import Pied from "./Pied";
import ListeProduitsbis from "./ListeProduitsbis";

import Encadre from "./Encadre";
import TP04 from "./TP04";
import Compteur from "./Compteur";
import Compteurbis from "./Compteurbis";
import Details from "./Details";
import Salutations from "./Salutations";

import FormulaireProfil from "./FormulaireProfil";
import ListeTaches from "./ListeTaches";
import CompteurTitre from "./CompteurTitre";
import Chrono from "./Chrono";
import TachesPersistantes from "./TachesPersistantes";
import Fetch from "./Fetch";
import ListeUtilisateurs from "./ListeUtilisateurs";

function App() {
  const art = ["Savon", "Lait", "Sucre"];

  const produits = [
    { id: 1, nom: "Clavier", prix: 15000 },
    { id: 2, nom: "Souris", prix: 8000 },
    { id: 3, nom: "Écran", prix: 95000 },
  ];
  const chers = produits.filter((p) => p.prix > 10000);

  return (
    <>
      {/* <h1>Bonjour React!</h1>
      <p>Ma premiere application React</p>
      <Carte /> 
      <Profil /> 
      <Statut connecte={false} /> 
      <Panier articles={art} /> 
      <ListeProduits produits={produits} /> 
       <h2>Tous les produits:</h2>
      <Catalogue enStock={produits} />
      <h2>Les produits chers superieurs à 10000:</h2>
      <Catalogue enStock={chers} />
      <h2>Panier vide:</h2>
      <Catalogue enStock={[]} /> 

      <Entete />
      <main>Contenu du site</main>
      <Carte titre="React" description="Bibliotheque d'interfaces" />
      <Carte titre="Vite" description="Outil de build rapide" />
      <Cartebis
        titre="Javascript"
        description="Best language in a Word"
        couleur="red"
      />
      <Cartebis titre="Java" description="Solid and amazing language" />

      <ListeProduitsbis produits={produits} /> 
      <Encadre titre="Astuce">
        <p>Lisez la documentation officielle.</p>
        <button>Compris</button>
      </Encadre>.   

      <TP04 />. 
      <Compteur /> 
      <Compteurbis />
      <Details />  
      <Salutations /> 
      <FormulaireProfil />

      <ListeTaches />  
      <CompteurTitre /> 
      <Chrono /> 
      <TachesPersistantes /> 
      <Fetch /> */}
      <ListeUtilisateurs />
    </>
  );
}

export default App;
