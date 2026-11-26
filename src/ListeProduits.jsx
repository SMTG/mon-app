import React from "react";

function ListeProduits({ produits }) {
  return (
    <ul>
      {produits.map((produit) => (
        <li key={produit.id}>
          {produit.nom} : {produit.prix} FCFA
        </li>
      ))}
    </ul>
  );
}

export default ListeProduits;
