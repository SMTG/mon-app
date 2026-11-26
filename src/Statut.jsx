import React from "react";

function Statut({ connecte }) {
  return (
    <div>
      <p>
        {connecte
          ? "Bienvenue, vous etes connecté"
          : "Veuillez vous connecter "}
      </p>
    </div>
  );
}

export default Statut;
