import React from "react";

const Tache = ({ tache, onBasculer, onSupprimer }) => {
  return (
    <li>
      <input type="checkbox" checked={tache.fait} onChange={onBasculer} />
      <span style={{ textDecoration: tache.fait ? "line-through" : "none" }}>
        {tache.texte}
      </span>
      <button onClick={onSupprimer}>Supprimer</button>
    </li>
  );
};

export default Tache;
