import React from "react";

function Profil() {
  const nom = "Gueye";
  const prenom = "Mor Talla";
  const age = 27;
  const enLigne = false;

  const styleTexte = {
    color: "white",
    backgroundColor: enLigne ? "seagreen" : "gray",
    padding: "12px",
    borderRadius: "10px",
    fontSize: "18px",
    marginLeft: 18,
  };
  return (
    <>
      <p style={styleTexte}>
        <h3>Profil: </h3>
        <p>Prenom: {prenom}</p>
        <p>Nom: {nom.toUpperCase()}</p>
        <p>Age: {age} ans</p>
        <img
          src={"/avatars/ma_photo" + ".jpeg"}
          width={50}
          height={50}
          alt={nom}
        />
      </p>
    </>
  );
}

export default Profil;
