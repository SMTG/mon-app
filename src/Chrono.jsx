import React from "react";

import { useEffect, useState } from "react";

export default function Chrono() {
  const [secondes, setSecondes] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setSecondes((s) => s + 1); // forme fonctionnelle : pas de dépendance
    }, 1000);
    return () => clearInterval(id); // NETTOYAGE : on arrête la minuterie
  }, []);

  return <p>Temps écoulé : {secondes} s</p>;
}
