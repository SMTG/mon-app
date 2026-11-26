import { useState } from "react";

const FormulaireProfil = () => {
  const lesprofils = { nom: "Adama", ville: "Diourbel", age: 24 };
  const [profil, setProfil] = useState(lesprofils);

  function changerVille() {
    setProfil({ ...profil, ville: "Thies" });
  }
  return (
    <div>
      <p>
        {profil.nom}, {profil.age} ans, {profil.ville}
      </p>
      <button onClick={changerVille}>Changer ville</button>
    </div>
  );
};
export default FormulaireProfil;
