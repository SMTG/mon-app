const Compteur = () => {
  let compteur = 0;

  function ajouter() {
    compteur = compteur + 1;
    console.log(compteur);
  }
  return (
    <div>
      <p>Compeur: {compteur}</p>
      <button onClick={ajouter}>+1</button>
    </div>
  );
};
export default Compteur;
