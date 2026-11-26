const vignette = (couleur) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">' +
      '<rect width="64" height="64" rx="8" fill="' +
      couleur +
      '"/></svg>',
  );

function Bouton({ texte, couleur = "steelblue", onClic }) {
  return (
    <button
      onClick={onClic}
      style={{
        backgroundColor: couleur,
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: 6,
        cursor: "pointer",
        marginRight: 8,
      }}
    >
      {texte}
    </button>
  );
}

function CarteProduit({ nom, prix, image }) {
  return (
    <div
      className="carte"
      style={{ display: "flex", gap: 12, alignItems: "center" }}
    >
      <img src={image} alt={nom} width="64" height="64" />
      <div>
        <strong>{nom}</strong>
        <br />
        {prix} FCFA
      </div>
    </div>
  );
}

function Encadre({ titre, children }) {
  return (
    <section className="encadre">
      <h4 style={{ margin: "0 0 6px" }}>{titre}</h4>
      {children}
    </section>
  );
}

const produits = [
  { id: 1, nom: "Clavier", prix: 15000, image: vignette("#0b5d75") },
  { id: 2, nom: "Souris", prix: 8000, image: vignette("#149eca") },
  { id: 3, nom: "Écran", prix: 95000, image: vignette("#2e9e5b") },
];

const TP04 = () => {
  return (
    <>
      <h3>Boutons</h3>
      <Bouton texte="Enregistrer" onClic={() => alert("Enregistré")} />
      <Bouton
        texte="Supprimer"
        couleur="crimson"
        onClic={() => alert("Supprimé")}
      />

      <h3>Produits</h3>
      {produits.map((p) => (
        <CarteProduit key={p.id} nom={p.nom} prix={p.prix} image={p.image} />
      ))}

      <h3>Encadrés (children)</h3>
      <Encadre titre="Astuce">
        <p>Lisez la documentation officielle sur react.dev.</p>
      </Encadre>
      <Encadre titre="À faire">
        <p>Refaites chaque exemple sans copier-coller.</p>
        <Bouton texte="Compris" onClic={() => alert("Bravo !")} />
      </Encadre>
    </>
  );
};

export default TP04;
