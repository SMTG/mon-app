import { useState } from "react";
import Tache from "./Tache";
const ListeTaches = () => {
  const [taches, setTaches] = useState([
    { id: 1, texte: "Apprendre JSX", fait: true },
    { id: 2, texte: "Comprendre useState", fait: false },
  ]);
  const [nouvelle, setNouvelle] = useState("");

  function ajouter() {
    const texte = nouvelle.trim();
    if (texte === "") return; // on refuse le vide
    const tache = { id: Date.now(), texte, fait: false };
    setTaches([...taches, tache]); // ajout immuable
    setNouvelle(""); // on vide le champ
  }
  function basculer(id) {
    setTaches(taches.map((t) => (t.id === id ? { ...t, fait: !t.fait } : t)));
  }

  function supprimer(id) {
    setTaches(taches.filter((t) => t.id !== id));
  }
  const restantes = taches.filter((t) => !t.fait).length; // valeur DÉRIVÉE

  return (
    <section>
      <h2>Mes tâches ({restantes} restantes)</h2>

      <input
        value={nouvelle}
        onChange={(e) => setNouvelle(e.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button onClick={ajouter}>Ajouter</button>

      {taches.length === 0 ? (
        <p>Aucune tâche.</p>
      ) : (
        <ul>
          {taches.map((t) => (
            <Tache
              key={t.id}
              tache={t}
              onBasculer={() => basculer(t.id)}
              onSupprimer={() => supprimer(t.id)}
            />
          ))}
        </ul>
      )}
      {taches.length > 0 && (
        <button onClick={() => setTaches([])}>Tout supprimer</button>
      )}
    </section>
  );
};
export default ListeTaches;
