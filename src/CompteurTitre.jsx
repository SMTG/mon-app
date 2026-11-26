import React, { useEffect, useState } from "react";

export default function CompteurTitre() {
  const [compteur, setCompteur] = useState(0);

  useEffect(() => {
    document.title = "Clics: " + compteur;
  }, [compteur]);

  return (
    <button onClick={() => setCompteur(compteur + 1)}>Clics: {compteur}</button>
  );
}
