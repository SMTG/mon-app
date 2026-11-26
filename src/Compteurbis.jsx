import { useState } from "react";

const Compteurbis = () => {
  const [compteur, setCompteur] = useState(0);
  return (
    <div>
      <p>Compteur: {compteur}</p>
      <button onClick={() => setCompteur(compteur + 1)}>+1</button>
      <button onClick={() => setCompteur(compteur - 1)}>-1</button>
      <button onClick={() => setCompteur(0)}>Remettre a zero</button>
    </div>
  );
};
export default Compteurbis;
