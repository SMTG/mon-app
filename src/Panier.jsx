import React from "react";

function Panier({ articles }) {
  if (articles.length === 0) {
    return <p>Votre panier est vide.</p>;
  }
  return <p>{articles.length} articles dans le panier</p>;
}

export default Panier;
