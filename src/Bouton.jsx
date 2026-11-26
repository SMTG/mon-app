import React from "react";

const Bouton = ({ texte, couleur = "blue", onClic }) => {
  return <button onClick={onClic}>{texte}</button>;
};

export default Bouton;
