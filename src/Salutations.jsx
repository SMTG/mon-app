import { useState } from "react";

const Salutations = () => {
  const [nom, setNom] = useState("");
  return (
    <div>
      <input
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Votre nom"
      />
      <p>{nom ? "Bonjour " + nom + " !" : "Entrez votre nom"}</p>
    </div>
  );
};
export default Salutations;
