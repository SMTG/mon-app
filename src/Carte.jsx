import React from "react";
import "./App.css";

function Carte(props) {
  return (
    <div className="carte">
      <h2 className="carte-titre">{props.titre}</h2>
      <p>{props.description}</p>
    </div>
  );
}

export default Carte;
