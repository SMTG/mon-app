import React from "react";

function Catalogue({ enStock }) {
  return (
    <section>
      {enStock.length === 0 ? (
        <p>Aucun produit.</p>
      ) : (
        <ul>
          {enStock.map((p) => (
            <li key={p.id}>
              {p.nom} - {p.prix} F CFA
              {p.prix < 10000 && <span className="badge">Promo</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Catalogue;
