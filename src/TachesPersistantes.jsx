import { useState, useEffect } from "react";

const CLE = "tp06-taches";

// Lecture sécurisée du localStorage (JSON invalide ou stockage indisponible)
function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    return brut
      ? JSON.parse(brut)
      : [{ id: 1, texte: "Premier essai", fait: false }];
  } catch {
    return [];
  }
}

// TP 6 – Exercices 1 et 2 : titre de l'onglet + sauvegarde dans le localStorage
export default function TachesPersistantes() {
  const [taches, setTaches] = useState(charger); // fonction d'initialisation : exécutée une fois
  const [nouvelle, setNouvelle] = useState("");

  // Effet 1 : sauvegarde à chaque changement de la liste
  useEffect(() => {
    try {
      localStorage.setItem(CLE, JSON.stringify(taches));
    } catch {
      /* stockage plein ou indisponible : on ignore */
    }
  }, [taches]);

  const restantes = taches.filter((t) => !t.fait).length;

  // Effet 2 : titre de l'onglet, avec nettoyage qui restaure l'ancien titre
  useEffect(() => {
    const ancienTitre = document.title;
    document.title = restantes + " tâche(s) restante(s)";
    return () => {
      document.title = ancienTitre;
    };
  }, [restantes]);

  function ajouter(e) {
    e.preventDefault();
    const texte = nouvelle.trim();
    if (texte === "") return;
    setTaches([...taches, { id: Date.now(), texte, fait: false }]);
    setNouvelle("");
  }

  function basculer(id) {
    setTaches(taches.map((t) => (t.id === id ? { ...t, fait: !t.fait } : t)));
  }

  return (
    <section className="carte">
      <h3>Tâches persistantes ({restantes} restantes)</h3>
      <p>
        Rechargez la page : la liste est conservée. Regardez aussi le titre de
        l'onglet.
      </p>
      <form onSubmit={ajouter}>
        <input
          value={nouvelle}
          onChange={(e) => setNouvelle(e.target.value)}
          placeholder="Nouvelle tâche"
        />{" "}
        <button type="submit">Ajouter</button>
      </form>
      <ul>
        {taches.map((t) => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.fait}
              onChange={() => basculer(t.id)}
            />{" "}
            <span className={t.fait ? "fait" : ""}>{t.texte}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
