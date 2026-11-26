import React from "react";

import { useEffect, useState } from "react";
export default function ListeUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  useEffect(() => {
    async function charger() {
      try {
        const reponse = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!reponse.ok) {
          throw new Error("Erreur HTTP " + reponse.status);
        }
        const donnees = await reponse.json();
        setUtilisateurs(donnees);
      } catch (e) {
        setErreur(e.message);
      } finally {
        setChargement(false);
      }
    }
    charger();
  }, []); // une seule fois au montage
  if (chargement) return <p>Chargement...</p>;
  if (erreur) return <p>Erreur : {erreur}</p>;

  return (
    <ul>
      {utilisateurs.map((u) => (
        <li key={u.id}>
          {u.name} - {u.email}
        </li>
      ))}
    </ul>
  );
}
